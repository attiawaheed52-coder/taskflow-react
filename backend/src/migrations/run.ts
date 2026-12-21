import database from "../config/database";
import { up as createUsersTable } from "./20261220000001-create-users";
import { up as createTasksTable } from "./20261221000002-create-tasks";

const runMigrations = async (): Promise<void> => {
  try {
    await database.authenticate();
    const queryInterface = database.getQueryInterface();

    await createUsersTable(queryInterface);
    await createTasksTable(queryInterface);
    console.log("Migrations executed successfully");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
};

runMigrations();
