import express from "express";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getCategories,
  getProductById,
  updateProduct,
} from "../controllers/productController.js";
import { authMiddleware } from "../middlewares/authmidleware.js";
import { adminMiddleware } from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.get("/categories", getCategories);
router.get("", getAllProducts);
router.get("/:id", getProductById);

router.post("", authMiddleware, adminMiddleware, createProduct);
router.put("/:id", authMiddleware, adminMiddleware, updateProduct);
router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

export default router;
