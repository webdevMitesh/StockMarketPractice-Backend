import express from "express";
import cors from "Cors";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import morgan from "morgan";
import stockRoutes from "./routes/stockRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use("/api/stocks", stockRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Rate Limiting

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});

app.use(limiter);

// Test Route

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Stock Market API Running"
    });
});

export default app;