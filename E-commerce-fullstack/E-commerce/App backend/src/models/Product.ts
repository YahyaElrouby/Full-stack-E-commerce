import mongoose, { Document, Schema } from "mongoose";

export interface IReview {
  rating: number;
  comment: string;
  date: Date;
  reviewerName: string;
}

export interface IProduct extends Document {
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
  shippingInformation?: string;
  warrantyInformation?: string;
  returnPolicy?: string;
  reviews: IReview[];
}

const reviewSchema = new Schema<IReview>(
  {
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
    date: { type: Date, default: Date.now },
    reviewerName: { type: String, required: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    discountPercentage: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    brand: { type: String, default: "Generic" },
    thumbnail: { type: String, default: "" },
    images: { type: [String], default: [] },
    tags: { type: [String], default: [] },
    weight: { type: Number },
    dimensions: {
      width: { type: Number },
      height: { type: Number },
      depth: { type: Number },
    },
    shippingInformation: { type: String, default: "Ships in 3-5 business days" },
    warrantyInformation: { type: String, default: "1 year warranty" },
    returnPolicy: { type: String, default: "30 days return policy" },
    reviews: { type: [reviewSchema], default: [] },
  },
  { timestamps: true }
);

productSchema.index({ title: "text", description: "text", brand: "text" });

const Product = mongoose.model<IProduct>("Product", productSchema);

export default Product;
