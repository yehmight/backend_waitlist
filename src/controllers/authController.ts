// src/controllers/authController.ts
import { Request, Response } from "express";
import { z } from "zod";
import jwt, { SignOptions } from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD_HASH,
  JWT_SECRET,
  JWT_EXPIRES_IN,
} = process.env;

// ----- 1️⃣  Helper that guarantees a string -----
function mustBeString(val: unknown, name: string): string {
  if (typeof val !== "string") {
    throw new Error(`Missing or invalid ${name} in .env`);
  }
  return val;
}

const jwtSecret = mustBeString(JWT_SECRET, "JWT_SECRET");
const adminEmail = mustBeString(ADMIN_EMAIL, "ADMIN_EMAIL");
const adminPasswordHash = mustBeString(ADMIN_PASSWORD_HASH, "ADMIN_PASSWORD_HASH");

// The expiresIn value can be a string (e.g. "1d") or a number of seconds.
// const jwtExpiresIn: SignOptions ["expiresIn"] = JWT_EXPIRES_IN ?? "1d";
const jwtExpiresIn: SignOptions["expiresIn"] = JWT_EXPIRES_IN
  ? (JWT_EXPIRES_IN as SignOptions["expiresIn"])
  : "1d";

// ----- 2️⃣  Validation schema -----
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    // ----- 3️⃣  Validate admin credentials -----
    if (email !== adminEmail) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const passwordMatch = await bcrypt.compare(
      password,
      adminPasswordHash
    );
    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ----- 4️⃣  Create JWT -----
    const signOptions: SignOptions = { expiresIn: jwtExpiresIn };
    const token = jwt.sign({ email: adminEmail }, jwtSecret, signOptions);

    return res.json({ token, expiresIn: jwtExpiresIn });
  } catch (err: any) {
    /* ZodError contains the array `issues` */
    if (err instanceof z.ZodError) {
      return res.status(400).json({ errors: err.issues });
    }
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};