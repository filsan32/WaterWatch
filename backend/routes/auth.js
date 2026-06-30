import express from "express";
import { register, login, getMe , forgotPassword ,verifyResetToken ,changePassword , resetPassword ,adminLogin } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", getMe);
router.post("/forgot-password", forgotPassword);

router.post("/verify-reset-token", verifyResetToken);

router.post("/change-password", changePassword);
router.post("/reset-password", resetPassword);
router.post("/admin/login", adminLogin);


export default router;