import type { Request, Response } from "express";
import { loginValidation, registerValidation } from "../validation/authValidation.js";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt, { type SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY as string;
const EXPIRED_IN = (process.env.EXPIRED_IN || "1d") as SignOptions["expiresIn"];

export async function login(request: Request, response: Response) {
  try {
    const data = request.body;
    const { error, value } = loginValidation.validate(data);
    if (error) {
      return response.status(400).json({ message: error.message });
    }

    const userExists = await User.findOne({ username: value.username });
    if (!userExists) {
      return response.status(400).json({ message: "Invalid username or password" });
    }

    const isPasswordValid = await bcrypt.compare(value.password, userExists.password);
    if (!isPasswordValid) {
      return response.status(400).json({ message: "Invalid username or password" });
    }

    const token = jwt.sign({ id: userExists._id, role: userExists.role }, SECRET_KEY, {
      expiresIn: EXPIRED_IN,
    });

    return response.status(200).json({
      message: "Logged in successfully",
      token,
      user: {
        id: userExists._id,
        username: userExists.username,
        role: userExists.role,
        firstName: userExists.firstName,
        lastName: userExists.lastName,
        email: userExists.email,
      },
    });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

export async function register(request: Request, response: Response) {
  try {
    const data = request.body;
    const { error, value } = registerValidation.validate(data);
    if (error) {
      return response.status(400).json({ message: error.message });
    }

    const userExists = await User.findOne({ username: value.username });
    if (userExists) {
      return response.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(value.password, 12);

    const user: any = await User.create({ ...value, password: hashedPassword });

    const token = jwt.sign({ id: user._id, role: user.role }, SECRET_KEY, {
      expiresIn: EXPIRED_IN,
    });

    return response.status(201).json({
      message: "User created",
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}

export async function getProfile(request: Request, response: Response) {
  try {
    const userID = request.user?.id;
    const user = await User.findById(userID).select("-password");
    if (!user) {
      return response.status(404).json({ message: "User not found" });
    }
    return response.status(200).json({ message: "User data", user });
  } catch (error) {
    console.log(error);
    return response.status(500).json({ message: "Server error" });
  }
}
