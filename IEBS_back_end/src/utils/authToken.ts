import crypto from "node:crypto";
import  {env}  from "../config/env.js";

export interface TokenPayload {
  sub: string;
  email: string;
  role: "admin";
  exp: number;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, key] = storedHash.split(":");
  if (!salt || !key) return false;
  const hashBuffer = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, "hex");
  return crypto.timingSafeEqual(hashBuffer, keyBuffer);
}

export function signToken(payload: Omit<TokenPayload, "exp">, expiresInHours = 8): string {
  const fullPayload: TokenPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + expiresInHours * 3600,
  };
  const data = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", env.tokenSecret)
    .update(data)
    .digest("base64url");
  return `${data}.${signature}`;
}

export function verifyToken(token: string): TokenPayload | null {
  const [data, signature] = token.split(".");
  if (!data || !signature) return null;

  const expectedSignature = crypto
    .createHmac("sha256", env.tokenSecret)
    .update(data)
    .digest("base64url");

  if (signature !== expectedSignature) return null;

  const decoded = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as TokenPayload;
  if (decoded.exp < Math.floor(Date.now() / 1000)) return null;

  return decoded;
}