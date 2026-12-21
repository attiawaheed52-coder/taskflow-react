import Task from "../models/task/task.model";
import User from "../models/user/user";

export const seedTasks = async (): Promise<void> => {
  const user = await User.findOne({ where: { email: "saba@gmail.com" } });
  if (!user) {
    return;
  }

  const sampleTasks = [
    {
      title: "Setup Express & Sequelize Backend",
      description: "Configure MySQL connection, models, and JWT auth",
      status: "completed" as const,
      priority: "high" as const,
      dueDate: new Date("2026-12-22"),
      userId: user.id,
    },
    {
      title: "Connect React Dashboard to API",
      description: "Replace mock endpoints with /api/tasks",
      status: "in-progress" as const,
      priority: "medium" as const,
      dueDate: new Date("2026-12-25"),
      userId: user.id,
    },
  ];

  for (const taskData of sampleTasks) {
    await Task.findOrCreate({
      where: { title: taskData.title, userId: taskData.userId },
      defaults: taskData,
    });
  }
};
