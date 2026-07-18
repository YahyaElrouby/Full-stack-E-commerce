import type { NextFunction, Request, Response } from "express";

export function adminMiddleware(request: Request, response: Response, next: NextFunction) {
  const role = request.user?.role;
  if (role !== "admin" && role !== "superadmin") {
    return response.status(403).json({ message: "Forbidden: admin access required" });
  }
  next();
}
