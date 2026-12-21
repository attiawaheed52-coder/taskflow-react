import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import adminUserRoutes from "./routes/adminUser.routes";
import taskRoutes from "./routes/task.routes";
import userRoutes from "./routes/user.routes";

const app = express();

app.use(cors());
app.use(express.json());

if (process.env.ENABLE_SWAGGER === "true") {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "TaskFlow API is running",
    health: "/api/health",
    docs: "/api-docs",
  });
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// Register API routes
app.use("/api/auth", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/users", adminUserRoutes);

export default app;