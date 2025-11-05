import jwt from "jsonwebtoken";
import crypto from "crypto";
import bcrypt from "bcryptjs";

export const createAccessToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });

export const createRefreshTokenPlain = () =>
  // buat token random panjang untuk refresh (bukan JWT wajib)
  crypto.randomBytes(64).toString("hex");

// hash refresh token sebelum simpan di DB
export const hashToken = async (token) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(token, salt);
};

export const compareTokenHash = async (token, hash) => {
  return bcrypt.compare(token, hash);
};
