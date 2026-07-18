import type { Request, Response } from "express";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { addToCartValidation, updateCartItemValidation } from "../validation/cartValidation.js";

async function buildCartResponse(userId: string) {
  const cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart) {
    return { items: [], totalPrice: 0 };
  }

  const items = cart.items
    .filter((item: any) => item.product)
    .map((item: any) => ({
      product: item.product,
      quantity: item.quantity,
      subtotal: item.product.price * item.quantity,
    }));

  const totalPrice = items.reduce((sum: number, item: any) => sum + item.subtotal, 0);

  return { items, totalPrice };
}

// GET /api/cart
export async function getCart(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const cart = await buildCartResponse(userId);
    return response.status(200).json(cart);
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// POST /api/cart
export async function addToCart(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const { error, value } = addToCartValidation.validate(request.body);
    if (error) {
      return response.status(400).json({ message: error.message });
    }

    const product = await Product.findById(value.productId);
    if (!product) {
      return response.status(404).json({ message: "Product not found" });
    }

    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = await Cart.create({ user: userId, items: [] });
    }

    const quantity = value.quantity || 1;
    const existingItem = cart.items.find((item) => item.product.toString() === value.productId);

    if (existingItem) {
      existingItem.quantity = Math.min(existingItem.quantity + quantity, product.stock || existingItem.quantity + quantity);
    } else {
      cart.items.push({ product: product._id as any, quantity });
    }

    await cart.save();
    const result = await buildCartResponse(userId);
    return response.status(200).json({ message: "Added to cart", ...result });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// PUT /api/cart/:productId
export async function updateCartItem(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const { productId } = request.params;
    const { error, value } = updateCartItemValidation.validate(request.body);
    if (error) {
      return response.status(400).json({ message: error.message });
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return response.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find((i) => i.product.toString() === productId);
    if (!item) {
      return response.status(404).json({ message: "Item not in cart" });
    }

    item.quantity = value.quantity;
    await cart.save();

    const result = await buildCartResponse(userId);
    return response.status(200).json({ message: "Cart updated", ...result });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/cart/:productId
export async function removeCartItem(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const { productId } = request.params;

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return response.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter((i) => i.product.toString() !== productId) as any;
    await cart.save();

    const result = await buildCartResponse(userId);
    return response.status(200).json({ message: "Item removed", ...result });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// DELETE /api/cart
export async function clearCart(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    await Cart.findOneAndUpdate({ user: userId }, { items: [] }, { upsert: true });
    return response.status(200).json({ message: "Cart cleared", items: [], totalPrice: 0 });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}
