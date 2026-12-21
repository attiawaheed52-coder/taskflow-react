import database from "../config/database";
import "../models/user/user";
import "../models/task/task.model";
import { seedUsers } from "./20261221000001-seed-users";
import { seedTasks } from "./20261221000002-seed-tasks";

const runSeeders = async (): Promise<void> => {
  try {
    await database.authenticate();
    await database.sync();

    await seedUsers();
    await seedTasks();
    console.log("Seeders executed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeder failed:", error);
    process.exit(1);
  }
};

runSeeders();
