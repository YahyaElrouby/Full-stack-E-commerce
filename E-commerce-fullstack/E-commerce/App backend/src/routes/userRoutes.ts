import express, { type Request, type Response } from "express";
import User from "../models/User.js";
import { authMiddleware } from "../middlewares/authmidleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";

const router = express.Router();

// GET /api/users (admin only)
router.get("", authMiddleware, adminMiddleware, async (request: Request, response: Response) => {
  try {
    const users = await User.find().select("-password");
    return response.status(200).json({ message: "Get all users", users });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
});

// GET /api/users/:id (admin only)
router.get("/:id", authMiddleware, adminMiddleware, async (request: Request, response: Response) => {
  try {
    const { id } = request.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return response.status(404).json({ message: "User not found" });
    }
    return response.status(200).json({ user });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
});

export default router;
