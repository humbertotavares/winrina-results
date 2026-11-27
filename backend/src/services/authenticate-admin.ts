import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { findAdminByEmail } from "../repositories/admin.repository.js";

export async function authenticateAdmin(email: string, password: string): Promise<string | null> {
  const admin = await findAdminByEmail(email);

  if (!admin) {
    return null;
  }

  const passwordMatches = await bcrypt.compare(password, admin.passwordHash);

  if (!passwordMatches) {
    return null;
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET não está definida.");
  }

  return jwt.sign(
    {
      sub: admin.id,
      email: admin.email,
    },
    jwtSecret,
    {
      expiresIn: "8h",
    },
  );
}
