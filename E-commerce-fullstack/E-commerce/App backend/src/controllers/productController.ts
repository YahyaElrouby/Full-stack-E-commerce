import type { Request, Response } from "express";
import Product from "../models/Product.js";
import { createProductValidation, updateProductValidation } from "../validation/productValidation.js";

// GET /api/products?limit=10&skip=0&search=&category=
export async function getAllProducts(request: Request, response: Response) {
  try {
    const limit = Math.min(parseInt(String(request.query.limit ?? "10"), 10) || 10, 100);
    const skip = parseInt(String(request.query.skip ?? "0"), 10) || 0;
    const search = String(request.query.search ?? "").trim();
    const category = String(request.query.category ?? "").trim();

    const filter: Record<string, unknown> = {};
    if (category) filter.category = category;
    if (search) filter.$text = { $search: search };

    const [products, total] = await Promise.all([
      Product.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      Product.countDocuments(filter),
    ]);

    return response.status(200).json({
      products: products.map((p) => ({ ...p.toObject(), id: p._id })),
      total,
      skip,
      limit,
    });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// GET /api/products/categories
export async function getCategories(request: Request, response: Response) {
  try {
    const categories = await Product.distinct("category");
    return response.status(200).json({ categories });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// GET /api/products/:id
export async function getProductById(request: Request, response: Response) {
  try {
    const { id } = request.params;
    const product = await Product.findById(id);
    if (!product) {
      return response.status(404).json({ message: "Product not found" });
    }
    return response.status(200).json({ ...product.toObject(), id: product._id });
  } catch (error) {
    console.log(error);
    return response.status(400).json({ message: "Invalid product id" });
  }
}

// POST /api/products (admin only)
export async function createProduct(request: Request, response: Response) {
  try {
    const { error, value } = createProductValidation.validate(request.body);
    if (error) {
      return response.status(400).json({ message: error.message });
    }
    const product = await Product.create(value);
    return response.status(201).json({ message: "Product created", product });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// PUT /api/products/:id (admin only)
export async function updateProduct(request: Request, response: Response) {
  try {
    const { id } = request.params;
    const { error, value } = updateProductValidation.validate(request.body);
    if (error) {
      return response.status(400).json({ message: error.message });
    }
    const product = await Product.findByIdAndUpdate(id, value, { new: true });
    if (!product) {
      return response.status(404).json({ message: "Product not found" });
    }
    return response.status(200).json({ message: "Product updated", product });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/products/:id (admin only)
export async function deleteProduct(request: Request, response: Response) {
  try {
    const { id } = request.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return response.status(404).json({ message: "Product not found" });
    }
    return response.status(200).json({ message: "Product deleted" });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}
