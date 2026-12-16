import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDb from "./config/connectDb.js";
import paymentRouter from "./routes/payment.route.js";
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
dotenv.config();
const app = express();
// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://interviewiq-client-b3yz.onrender.com"
    ],
    credentials: true,
  })
);

// Routes
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "InterviewIQ Backend Running 🚀",
  });
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/payment" , paymentRouter)
const PORT = process.env.PORT || 6000;

// Start Server
const startServer = async () => {
  try {
    await connectDb();
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
