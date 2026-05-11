import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {

    try {
        let token;
        // Check authorization header
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer")
        ) {

            token = req.headers.authorization.split(" ")[1];

        }
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized"
            });
        }
        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        // Get user
        req.user = await User.findById(decoded.id).select("-password");
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Token failed"
        });
    }
};