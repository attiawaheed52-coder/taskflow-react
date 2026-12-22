import type { Request, Response } from "express";
import app from "../src/app";
import database from "../src/config/database";
import "../src/models/user/user";
import "../src/models/task/task.model";

let isInitialized = false;

const ensureDbReady = async (): Promise<void> => {
  if (isInitialized) return;
  await database.authenticate();
  await database.sync();
  isInitialized = true;
};

export default async function handler(req: Request, res: Response) {
  try {
    await ensureDbReady();
    return app(req, res);
  } catch (error) {
    console.error("Serverless handler error:", error);
    return res.status(500).json({
      message: "Backend initialization failed. Check DB_* environment variables.",
    });
  }
}
