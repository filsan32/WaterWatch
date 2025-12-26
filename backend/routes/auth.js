import express from "express";
import { signup, login, forgotPassword, resetPassword, socialLogin } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.post("/social-login", socialLogin);

export default router;
