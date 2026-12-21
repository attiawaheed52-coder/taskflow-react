import database from "./config/database";
import "./models/user/user"; // registers the User model with Sequelize
import "./models/task/task.model"; // registers the Task model with Sequelize
import app from "./app";

const PORT = process.env.PORT || 5000;

const startServer = async (): Promise<void> => {
  try {
    await database.authenticate();
    console.log("MySQL database connected successfully");

    await database.sync(); // creates the "users" table if it doesn't exist
    console.log("Database models synchronized");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      if (process.env.ENABLE_SWAGGER === "true") {
        console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
      }
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
