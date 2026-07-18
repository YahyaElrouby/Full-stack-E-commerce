import Joi from "joi";

export const addToCartValidation = Joi.object({
  productId: Joi.string().required(),
  quantity: Joi.number().min(1).default(1).optional(),
});

export const updateCartItemValidation = Joi.object({
  quantity: Joi.number().min(1).required(),
});
