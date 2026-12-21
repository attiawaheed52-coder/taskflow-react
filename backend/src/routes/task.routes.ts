import { Router } from "express";
import {
  createTaskController,
  deleteTaskController,
  getTaskByIdController,
  getTasksController,
  updateTaskController,
} from "../controllers/task.controller";
import { authenticate } from "../middlewares/auth.middleware";
import {
  validateTaskId,
  validateTaskInput,
  validateTaskUpdate,
} from "../models/task/task.validation";

const router = Router();

// All task routes require a valid JWT token
router.use(authenticate);

router.post("/", validateTaskInput, createTaskController);
router.get("/", getTasksController);
router.get("/:id", validateTaskId, getTaskByIdController);
router.put("/:id", validateTaskId, validateTaskUpdate, updateTaskController);
router.delete("/:id", validateTaskId, deleteTaskController);

export default router;
