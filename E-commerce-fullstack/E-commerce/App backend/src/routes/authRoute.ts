import express from "express";
import { getProfile, login, register } from "../controllers/userController.js";
import { authMiddleware } from "../middlewares/authmidleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/me", authMiddleware, getProfile);

export default router;
