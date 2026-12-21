import { Router } from "express";
import {
  deleteUserController,
  getAllUsersController,
} from "../controllers/auth.controller";
import { authenticate, authorizeRoles } from "../middlewares/auth.middleware";

const router = Router();

// Admin-only user management routes
router.use(authenticate, authorizeRoles("admin"));

router.get("/", getAllUsersController);
router.delete("/:id", deleteUserController);

export default router;
