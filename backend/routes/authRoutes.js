import {
  register,
  login,
  refresh,
  logout,
  me,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import express from "express";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refresh); // ✅ tambahkan ini
router.get("/me", protect, me);
router.post("/logout", logout);

export default router;
