import bcrypt from "bcrypt";
import User from "../models/user/user";

const SALT_ROUNDS = 10;

export const seedUsers = async (): Promise<void> => {
  const defaultUsers = [
    {
      name: "Admin User",
      email: "admin@taskflow.com",
      password: await bcrypt.hash("admin123", SALT_ROUNDS),
      role: "admin" as const,
    },
    {
      name: "Saba",
      email: "saba@gmail.com",
      password: await bcrypt.hash("saba123", SALT_ROUNDS),
      role: "user" as const,
    },
  ];

  for (const userData of defaultUsers) {
    await User.findOrCreate({
      where: { email: userData.email },
      defaults: userData,
    });
  }
};
