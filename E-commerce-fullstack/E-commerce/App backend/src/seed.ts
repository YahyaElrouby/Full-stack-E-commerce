import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";
import User from "./models/User.js";
import bcrypt from "bcrypt";

dotenv.config();

const products = [
  {
    title: "Brown Oversized Hoodie",
    description: "A cozy oversized hoodie made from heavyweight cotton fleece. Perfect for everyday layering.",
    category: "hoodies",
    price: 850,
    discountPercentage: 0,
    rating: 4.0,
    stock: 25,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
      "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=800",
    ],
    tags: ["hoodie", "streetwear", "winter"],
    weight: 0.8,
    dimensions: { width: 30, height: 40, depth: 3 },
  },
  {
    title: "Baby Blue Hoodie",
    description: "Soft baby blue hoodie with a relaxed fit and adjustable drawstring hood.",
    category: "hoodies",
    price: 850,
    discountPercentage: 5,
    rating: 4.4,
    stock: 18,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500",
    images: ["https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800"],
    tags: ["hoodie", "casual"],
    weight: 0.75,
    dimensions: { width: 30, height: 40, depth: 3 },
  },
  {
    title: "Printed Graphic Hoodie",
    description: "Bold printed hoodie featuring an original graphic design on heavyweight fabric.",
    category: "hoodies",
    price: 1000,
    discountPercentage: 10,
    rating: 4.5,
    stock: 12,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500",
    images: ["https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800"],
    tags: ["hoodie", "graphic", "streetwear"],
    weight: 0.85,
    dimensions: { width: 30, height: 40, depth: 3 },
  },
  {
    title: "Classic White T-Shirt",
    description: "A timeless white crewneck t-shirt made from 100% combed cotton.",
    category: "t-shirts",
    price: 350,
    discountPercentage: 0,
    rating: 4.2,
    stock: 40,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"],
    tags: ["t-shirt", "basics"],
    weight: 0.2,
    dimensions: { width: 28, height: 35, depth: 1 },
  },
  {
    title: "Black Slim Fit Jeans",
    description: "Slim fit jeans with a bit of stretch for all-day comfort.",
    category: "jeans",
    price: 1200,
    discountPercentage: 15,
    rating: 4.3,
    stock: 20,
    brand: "V-idea Denim",
    thumbnail: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    images: ["https://images.unsplash.com/photo-1542272604-787c3835535d?w=800"],
    tags: ["jeans", "denim"],
    weight: 0.6,
    dimensions: { width: 35, height: 100, depth: 2 },
  },
  {
    title: "Beige Cargo Pants",
    description: "Utility cargo pants with multiple pockets and an adjustable waistband.",
    category: "pants",
    price: 950,
    discountPercentage: 0,
    rating: 4.1,
    stock: 15,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=500",
    images: ["https://images.unsplash.com/photo-1517438476312-10d79c077509?w=800"],
    tags: ["pants", "cargo", "streetwear"],
    weight: 0.7,
    dimensions: { width: 35, height: 100, depth: 2 },
  },
  {
    title: "Grey Zip-Up Jacket",
    description: "Lightweight zip-up jacket, perfect for transitional weather.",
    category: "jackets",
    price: 1400,
    discountPercentage: 20,
    rating: 4.6,
    stock: 10,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"],
    tags: ["jacket", "outerwear"],
    weight: 0.9,
    dimensions: { width: 32, height: 42, depth: 4 },
  },
  {
    title: "White Low-Top Sneakers",
    description: "Minimalist low-top sneakers with a durable rubber sole.",
    category: "shoes",
    price: 1600,
    discountPercentage: 0,
    rating: 4.7,
    stock: 22,
    brand: "V-idea Footwear",
    thumbnail: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800"],
    tags: ["shoes", "sneakers"],
    weight: 1.0,
    dimensions: { width: 30, height: 12, depth: 20 },
  },
  {
    title: "Canvas Tote Bag",
    description: "Durable canvas tote bag, great for everyday carry.",
    category: "accessories",
    price: 400,
    discountPercentage: 0,
    rating: 4.0,
    stock: 30,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500",
    images: ["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800"],
    tags: ["bag", "accessory"],
    weight: 0.3,
    dimensions: { width: 40, height: 35, depth: 10 },
  },
  {
    title: "Wool Beanie",
    description: "Warm wool-blend beanie with a ribbed knit.",
    category: "accessories",
    price: 250,
    discountPercentage: 0,
    rating: 4.3,
    stock: 35,
    brand: "V-idea",
    thumbnail: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500",
    images: ["https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800"],
    tags: ["beanie", "winter"],
    weight: 0.15,
    dimensions: { width: 20, height: 20, depth: 5 },
  },
];

async function seed() {
  const dbUrl = process.env.DATABASE_URL || "mongodb://localhost:27017/store_project";
  await mongoose.connect(dbUrl);
  console.log("Connected to", dbUrl);

  await Product.deleteMany({});
  await Product.insertMany(products);

  console.log(`Seeded ${products.length} products`);

  // Create an admin user if not exists. Credentials can be overridden via env vars:
  // SEED_ADMIN_USER, SEED_ADMIN_PASS, SEED_ADMIN_EMAIL
  const adminUsername = process.env.SEED_ADMIN_USER || "admin";
  const adminPass = process.env.SEED_ADMIN_PASS || "admin123";
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@example.com";

  try {
    const existing = await User.findOne({ username: adminUsername });
    if (!existing) {
      const hashed = await bcrypt.hash(adminPass, 12);
      await User.create({ username: adminUsername, password: hashed, role: "admin", email: adminEmail, firstName: "Admin" });
      console.log(`Created admin user '${adminUsername}' with password '${adminPass}'`);
    } else {
      console.log(`Admin user '${adminUsername}' already exists`);
    }
  } catch (err) {
    console.error("Failed to create admin user:", err);
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
