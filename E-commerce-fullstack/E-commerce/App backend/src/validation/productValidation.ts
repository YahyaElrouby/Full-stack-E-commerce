import Joi from "joi";

export const createProductValidation = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  category: Joi.string().required(),
  price: Joi.number().min(0).required(),
  discountPercentage: Joi.number().min(0).max(100).optional(),
  rating: Joi.number().min(0).max(5).optional(),
  stock: Joi.number().min(0).required(),
  brand: Joi.string().optional(),
  thumbnail: Joi.string().allow("").optional(),
  images: Joi.array().items(Joi.string()).optional(),
  tags: Joi.array().items(Joi.string()).optional(),
  weight: Joi.number().optional(),
  dimensions: Joi.object({
    width: Joi.number().optional(),
    height: Joi.number().optional(),
    depth: Joi.number().optional(),
  }).optional(),
  shippingInformation: Joi.string().optional(),
  warrantyInformation: Joi.string().optional(),
  returnPolicy: Joi.string().optional(),
});

export const updateProductValidation = createProductValidation.fork(
  ["title", "description", "category", "price", "stock"],
  (schema) => schema.optional()
);
