import mongoose, { Document, Schema } from "mongoose";

export enum UserRoles {
  USER = "user",
  ADMIN = "admin",
  SUPERADMIN = "superadmin",
}

export interface IUser extends Document {
  username: string;
  password: string;
  role: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}

const userSchema = new Schema<IUser>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRoles), default: UserRoles.USER },
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
  },
  { timestamps: true }
);

const User = mongoose.model<IUser>("User", userSchema);

export default User;
