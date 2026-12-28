import { Sequelize } from "sequelize";
import mysql2 from "mysql2";
import env from "dotenv";
export interface DatabaseConfig {
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  dialect: 'mysql';
  pool: {
    max: number;
    min: number;
    acquire: number;
    idle: number;
  };
}

env.config();

const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD!,
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mysql",
    dialectModule: mysql2,
    dialectOptions:
      process.env.DB_SSL === "true" ? { ssl: { rejectUnauthorized: true } } : {},
    logging: false,
  }
);

export default sequelize;