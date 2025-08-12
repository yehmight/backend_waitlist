// src/models/WaitlistUser.ts
import { Schema, model, Document } from "mongoose";

export interface IWaitlistUser extends Document {
  name: string;
  email: string;
  phone?: string;
  role?: string;
  properties?: string;
  city?: string;
  contactMethod?: string;
  comments?: string;
  createdAt: Date;
}

const WaitlistUserSchema = new Schema<IWaitlistUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  role: { type: String },
  properties: { type: String },
  city: { type: String },
  contactMethod: { type: String },
  comments: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const WaitlistUser = model<IWaitlistUser>("WaitlistUser", WaitlistUserSchema);
