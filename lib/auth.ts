import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "lumintu-secret";

export async function hashPassword(
  password: string
) {
  return bcrypt.hash(
    password,
    10
  );
}

export async function verifyPassword(
  password: string,
  hash: string
) {
  return bcrypt.compare(
    password,
    hash
  );
}

export function generateToken(
  payload: any
) {
  return jwt.sign(
    payload,
    JWT_SECRET,
    {
      expiresIn: "30d",
    }
  );
}

export function verifyToken(
  token: string
) {
  try {
    return jwt.verify(
      token,
      JWT_SECRET
    );
  } catch {
    return null;
  }
}