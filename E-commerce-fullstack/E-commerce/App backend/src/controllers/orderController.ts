import type { Request, Response } from "express";
import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// POST /api/orders  (checkout)
// Accepts either a body of { items: [{ productId, quantity }] } straight from the
// client-side cart, or (if no items are sent) falls back to the server-side cart.
export async function createOrder(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const bodyItems: Array<{ productId: string; quantity: number }> | undefined = request.body?.items;

    let sourceItems: { productId: string; quantity: number }[] = [];

    if (Array.isArray(bodyItems) && bodyItems.length > 0) {
      sourceItems = bodyItems;
    } else {
      const cart = await Cart.findOne({ user: userId });
      if (cart) {
        sourceItems = cart.items.map((i) => ({ productId: i.product.toString(), quantity: i.quantity }));
      }
    }

    if (sourceItems.length === 0) {
      return response.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = [];
    for (const entry of sourceItems) {
      const product = await Product.findById(entry.productId);
      if (!product) continue;
      if (product.stock < entry.quantity) {
        return response.status(400).json({ message: `Not enough stock for ${product.title}` });
      }
      orderItems.push({
        product: product._id,
        title: product.title,
        price: product.price,
        quantity: entry.quantity,
        thumbnail: product.thumbnail,
      });
    }

    if (orderItems.length === 0) {
      return response.status(400).json({ message: "None of the items in the cart could be found" });
    }

    const totalPrice = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({
      user: userId,
      items: orderItems,
      totalPrice,
    });

    // decrement stock
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } });
    }

    // clear the server-side cart too, in case it was used
    await Cart.findOneAndUpdate({ user: userId }, { items: [] });

    return response.status(201).json({ message: "Order placed", order });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// GET /api/orders/mine
export async function getMyOrders(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
    return response.status(200).json({ orders });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// GET /api/orders/:id
export async function getOrderById(request: Request, response: Response) {
  try {
    const userId = request.user!.id;
    const role = request.user!.role;
    const { id } = request.params;

    const order = await Order.findById(id);
    if (!order) {
      return response.status(404).json({ message: "Order not found" });
    }
    if (order.user.toString() !== userId && role !== "admin" && role !== "superadmin") {
      return response.status(403).json({ message: "Forbidden" });
    }
    return response.status(200).json({ order });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// GET /api/orders (admin only)
export async function getAllOrders(request: Request, response: Response) {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate("user", "username email");
    return response.status(200).json({ orders });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

// PUT /api/orders/:id/status (admin only)
export async function updateOrderStatus(request: Request, response: Response) {
  try {
    const { id } = request.params;
    const { status } = request.body;
    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!order) {
      return response.status(404).json({ message: "Order not found" });
    }
    return response.status(200).json({ message: "Order status updated", order });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}
