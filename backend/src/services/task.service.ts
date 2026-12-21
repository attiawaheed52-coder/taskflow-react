import Task, { TaskPriority, TaskStatus } from "../models/task/task.model";
import User from "../models/user/user";
import { ServiceError } from "./user.service";

export interface CreateTaskInput {
  title: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date | null;
  userId: number;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string | null;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date | null;
}

interface TaskAccessContext {
  taskId: number;
  userId: number;
  role: "user" | "admin";
}

const findAccessibleTask = async ({ taskId, userId, role }: TaskAccessContext) => {
  const task = await Task.findByPk(taskId);
  if (!task) {
    throw new ServiceError("Task not found", 404);
  }

  if (role !== "admin" && task.userId !== userId) {
    throw new ServiceError("Forbidden: you do not have access to this task", 403);
  }

  return task;
};

export const createTask = async ({
  title,
  description,
  status,
  priority,
  dueDate,
  userId,
}: CreateTaskInput) => {
  return Task.create({
    title,
    userId,
    ...(description !== undefined ? { description } : {}),
    ...(status !== undefined ? { status } : {}),
    ...(priority !== undefined ? { priority } : {}),
    ...(dueDate !== undefined ? { dueDate } : {}),
  });
};

export const getTasks = async (userId: number, role: "user" | "admin") => {
  return Task.findAll({
    ...(role === "admin" ? {} : { where: { userId } }),
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email", "role"],
      },
    ],
    order: [["createdAt", "DESC"]],
  });
};

export const getTaskById = async (context: TaskAccessContext) => {
  return findAccessibleTask(context);
};

export const updateTask = async (
  context: TaskAccessContext,
  updates: UpdateTaskInput
) => {
  const task = await findAccessibleTask(context);

  await task.update({
    ...(updates.title !== undefined ? { title: updates.title } : {}),
    ...(updates.description !== undefined ? { description: updates.description } : {}),
    ...(updates.status !== undefined ? { status: updates.status } : {}),
    ...(updates.priority !== undefined ? { priority: updates.priority } : {}),
    ...(updates.dueDate !== undefined ? { dueDate: updates.dueDate } : {}),
  });

  return task;
};

export const deleteTask = async (context: TaskAccessContext) => {
  const task = await findAccessibleTask(context);
  await task.destroy();
};
