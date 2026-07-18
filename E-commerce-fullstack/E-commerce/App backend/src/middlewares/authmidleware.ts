import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export interface AuthPayload {
  id: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthPayload;
    }
  }
}

export function authMiddleware(request: Request, response: Response, next: NextFunction) {
  const authorization = request.headers?.authorization;
  if (!authorization) {
    return response.status(401).json({ message: "Unauthorized" });
  }

  const token = authorization.split(" ")[1];
  if (!token) {
    return response.status(401).json({ message: "Unauthorized" });
  }

  try {
    const payload = jwt.verify(token, process.env.SECRET_KEY as string) as AuthPayload;
    request.user = payload;
    next();
  } catch (error) {
    return response.status(401).json({ message: "Invalid token" });
  }
}
