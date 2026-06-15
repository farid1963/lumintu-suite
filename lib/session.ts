import jwt from "jsonwebtoken";

const JWT_SECRET =
  process.env.JWT_SECRET ||
  "lumintu-secret";

export interface SessionUser {
  id: number;
  email: string;
  role: string;
}

export function getSession(
  token?: string
): SessionUser | null {
  try {
    if (!token) {
      return null;
    }

    return jwt.verify(
      token,
      JWT_SECRET
    ) as SessionUser;
  } catch {
    return null;
  }
}