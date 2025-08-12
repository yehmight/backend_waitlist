import { Request, Response } from "express";
import { WaitlistUser } from "../models/WaitlistUser";

export const getAllWaitlistUsers = async (req: Request, res: Response) => {
  try {
    const users = await WaitlistUser.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching waitlist users:", err);
    res.status(500).json({ message: "Server error fetching users" });
  }
};
