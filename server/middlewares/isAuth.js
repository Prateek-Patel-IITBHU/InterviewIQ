import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
    try {
        // console.log("Cookies =>", req.cookies);
        // console.log("Token =>", req.cookies?.token);
        // console.log("Type =>", typeof req.cookies?.token);
        // console.log("Headers =>", req.headers.cookie);

        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No token found",
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.userId = decoded.userId;

        next();

    } catch (error) {
        console.error(error);
        

        return res.status(401).json({
            success: false,
            message: error.message,
        });
    }
};

export default isAuth;