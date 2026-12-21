import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user/user";

const SALT_ROUNDS = 10;

export class ServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
  }
}

export interface SignupInput {
  name: string;
  email: string;
  password: string;
  role?: "user" | "admin";
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface ResetPasswordInput {
  email: string;
  newPassword: string;
}

const sanitizeUser = (user: User) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ServiceError("JWT_SECRET is not configured", 500);
  }
  return secret;
};

export const signupUser = async ({ name, email, password, role }: SignupInput) => {
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new ServiceError("Email already exists", 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    ...(role ? { role } : {}),
  });

  return sanitizeUser(user);
};

export const loginUser = async ({ email, password }: LoginInput) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new ServiceError("Invalid email or password", 401);
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ServiceError("Invalid email or password", 401);
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    getJwtSecret(),
    { expiresIn: "1d" }
  );

  return {
    token,
    user: sanitizeUser(user),
  };
};

export const resetPassword = async ({ email, newPassword }: ResetPasswordInput) => {
  const user = await User.findOne({ where: { email } });
  if (!user) {
    throw new ServiceError("Email not found", 404);
  }

  user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await user.save();

  return sanitizeUser(user);
};

export const changePassword = async (
  userId: number,
  currentPassword: string,
  newPassword: string
) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new ServiceError("User not found", 404);
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password);
  if (!isMatch) {
    throw new ServiceError("Current password is incorrect", 400);
  }

  user.password = await bcrypt.hash(newPassword, SALT_ROUNDS);
  await user.save();

  return sanitizeUser(user);
};

export const updateProfile = async (
  userId: number,
  name: string,
  email: string
) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new ServiceError("User not found", 404);
  }

  const existing = await User.findOne({ where: { email } });
  if (existing && existing.id !== userId) {
    throw new ServiceError("Email already in use by another account", 409);
  }

  user.name = name;
  user.email = email;
  await user.save();

  return sanitizeUser(user);
};

export const getAllUsers = async () => {
  const users = await User.findAll({
    attributes: ["id", "name", "email", "role", "createdAt", "updatedAt"],
    order: [["createdAt", "DESC"]],
  });
  return users;
};

export const deleteUserById = async (userId: number) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw new ServiceError("User not found", 404);
  }
  await user.destroy();
};
