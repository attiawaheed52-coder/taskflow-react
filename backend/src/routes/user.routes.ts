import { Router } from "express";
import {
  changePasswordController,
  login,
  signup,
  updateProfileController,
} from "../controllers/auth.controller";
import { authenticate } from "../middlewares/auth.middleware";
import {
  validateChangePassword,
  validateLogin,
  validateSignup,
  validateUpdateProfile,
} from "../models/user/user.validation";

const router = Router();

router.post("/signup", validateSignup, signup);
router.post("/login", validateLogin, login);
router.put("/change-password", authenticate, validateChangePassword, changePasswordController);
router.put("/profile", authenticate, validateUpdateProfile, updateProfileController);

export default router;
