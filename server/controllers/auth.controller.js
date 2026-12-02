import User from "../models/user.model.js";
import getToken from "../config/token.js";

export const googleAuth = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and Email are required",
            });
        }

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                name,
                email,
            });
        }

        // Generate JWT
        const token = await getToken(user._id);

        console.log("Generated Token:", token);

        // Save token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,          // keep false for localhost
            sameSite: "lax",        // use lax during development
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(200).json({
            success: true,
            message: "Google Login Successful",
            user,
            token, // remove this in production if you don't want to expose it
        });

    } catch (error) {
        console.error("Google Auth Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const logOut = async (req, res) => {
    try {
        res.clearCookie("token");

        return res.status(200).json({
            success: true,
            message: "Logout Successful",
        });
    } catch (error) {
        console.error("Logout Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};