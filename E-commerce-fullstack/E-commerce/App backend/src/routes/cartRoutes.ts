import express from "express";
import {
  addToCart,
  clearCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../controllers/cartController.js";
import { authMiddleware } from "../middlewares/authmidleware.js";

const router = express.Router();

router.use(authMiddleware);

router.get("", getCart);
router.post("", addToCart);
router.put("/:productId", updateCartItem);
router.delete("/:productId", removeCartItem);
router.delete("", clearCart);

export default router;
