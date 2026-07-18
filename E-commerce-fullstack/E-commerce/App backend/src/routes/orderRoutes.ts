import express from "express";
import {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
} from "../controllers/orderController.js";
import { authMiddleware } from "../middlewares/authmidleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

router.post("", createOrder);
router.get("/mine", getMyOrders);
router.get("", adminMiddleware, getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", adminMiddleware, updateOrderStatus);

export default router;
