import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import {
  createTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateTask,
} from "../services/task.service";
import { ServiceError } from "../services/user.service";

const handleControllerError = (res: Response, error: unknown): void => {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  res.status(500).json({ message: "Internal server error" });
};

export const createTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { title, description, status, priority, dueDate, userId } = req.body;
    const targetUserId =
      req.user.role === "admin" && userId ? Number(userId) : req.user.id;

    const task = await createTask({
      title,
      description,
      status,
      priority,
      dueDate,
      userId: targetUserId,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getTasksController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const tasks = await getTasks(req.user.id, req.user.role);
    res.status(200).json({ tasks });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getTaskByIdController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const task = await getTaskById({
      taskId: Number(req.params.id),
      userId: req.user.id,
      role: req.user.role,
    });

    res.status(200).json({ task });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const updateTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { title, description, status, priority, dueDate } = req.body;
    const task = await updateTask(
      {
        taskId: Number(req.params.id),
        userId: req.user.id,
        role: req.user.role,
      },
      { title, description, status, priority, dueDate }
    );

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const deleteTaskController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    await deleteTask({
      taskId: Number(req.params.id),
      userId: req.user.id,
      role: req.user.role,
    });

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    handleControllerError(res, error);
  }
};
