import Joi from "joi";

export const loginValidation = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required(),
});

export const registerValidation = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  firstName: Joi.string().allow("").optional(),
  lastName: Joi.string().allow("").optional(),
  email: Joi.string().email({ tlds: { allow: false } }).allow("").optional(),
  role: Joi.string().optional(),
});
