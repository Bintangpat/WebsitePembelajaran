import User from "../model/User.js";
import {
  createAccessToken,
  createRefreshTokenPlain,
  hashToken,
  compareTokenHash,
} from "../utils/tokens.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// durasi (boleh disesuaikan)
const ACCESS_EXP = "15m";
const REFRESH_EXPIRE_DAYS = 7;

const cookieOptions = {
  httpOnly: true,
  // In production we require Secure + SameSite=None for cross-site cookies over HTTPS.
  // In local development we keep Secure=false and SameSite=Lax to avoid issues.
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
  // set cookie path to root so it's sent for all /api routes (including /api/auth/refresh)
  path: "/",
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const exist = await User.findOne({ email });
    if (exist) return res.status(400).json({ message: "Email exists" });
    const user = await User.create({ name, email, password });
    res.status(201).json({
      message: "Registered",
      user: { id: user._id, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, deviceInfo } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const accessToken = createAccessToken({ id: user._id, roles: user.roles });
    const refreshPlain = createRefreshTokenPlain();
    const refreshHash = await hashToken(refreshPlain);

    // simpan hashed refresh token ke user
    const expiresAt = new Date(
      Date.now() + REFRESH_EXPIRE_DAYS * 24 * 3600 * 1000
    );
    user.refreshTokens.push({ tokenHash: refreshHash, expiresAt, deviceInfo });
    await user.save();

    // kirim refresh token di HttpOnly cookie (lebih aman daripada localStorage)
    res.cookie("refreshToken", refreshPlain, {
      ...cookieOptions,
      maxAge: REFRESH_EXPIRE_DAYS * 24 * 3600 * 1000,
    });

    res.json({
      accessToken,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        roles: user.roles,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// refresh endpoint -> generate new access token (+ new refresh token rotation)
export const refresh = async (req, res) => {
  try {
    const refreshPlain = req.cookies?.refreshToken;
    if (!refreshPlain)
      return res.status(401).json({ message: "No refresh token" });

    // find user who has matching stored refresh token (compare hashes)
    const users = await User.find({
      "refreshTokens.expiresAt": { $gt: new Date() },
    });
    // brute-force compare all users' refreshTokens -> for scale, use collection instead
    let foundUser = null;
    let foundTokenIndex = -1;

    for (const user of users) {
      for (let i = 0; i < user.refreshTokens.length; i++) {
        const rt = user.refreshTokens[i];
        if (await compareTokenHash(refreshPlain, rt.tokenHash)) {
          foundUser = user;
          foundTokenIndex = i;
          break;
        }
      }
      if (foundUser) break;
    }

    if (!foundUser) {
      // possible token reuse or invalid
      return res.status(403).json({ message: "Invalid refresh token" });
    }

    // rotate: remove old refresh token entry
    foundUser.refreshTokens.splice(foundTokenIndex, 1);

    // issue new tokens
    const accessToken = createAccessToken({
      id: foundUser._id,
      roles: foundUser.roles,
    });
    const newRefreshPlain = createRefreshTokenPlain();
    const newRefreshHash = await hashToken(newRefreshPlain);
    const newExpiresAt = new Date(
      Date.now() + REFRESH_EXPIRE_DAYS * 24 * 3600 * 1000
    );
    foundUser.refreshTokens.push({
      tokenHash: newRefreshHash,
      expiresAt: newExpiresAt,
    });

    await foundUser.save();

    // set new cookie
    res.cookie("refreshToken", newRefreshPlain, {
      ...cookieOptions,
      maxAge: REFRESH_EXPIRE_DAYS * 24 * 3600 * 1000,
    });

    res.json({
      accessToken,
      user: {
        id: foundUser._id,
        email: foundUser.email,
        roles: foundUser.roles,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    const refreshPlain = req.cookies?.refreshToken;
    if (refreshPlain) {
      // find user & remove refresh token (revoke)
      const users = await User.find({});
      for (const user of users) {
        for (let i = 0; i < user.refreshTokens.length; i++) {
          if (
            await compareTokenHash(
              refreshPlain,
              user.refreshTokens[i].tokenHash
            )
          ) {
            user.refreshTokens.splice(i, 1);
            await user.save();
            break;
          }
        }
      }
    }

    // clear cookie on client (match path)
    res.clearCookie("refreshToken", { path: "/" });
    res.json({ message: "Logged out" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// auth-me endpoint: membaca access token dari Authorization header
export const me = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ message: "Not authenticated" });
    const user = await User.findById(userId).select("-password -refreshTokens");
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
