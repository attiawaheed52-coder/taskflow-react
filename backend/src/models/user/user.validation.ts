import { NextFunction, Request, Response } from "express";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ROLES = ["user", "admin"] as const;

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isValidEmail = (value: unknown): value is string =>
  isNonEmptyString(value) && EMAIL_REGEX.test(value.trim());

export const validateSignup = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { name, email, password, role } = req.body ?? {};

  if (!isNonEmptyString(name) || name.trim().length < 2 || name.trim().length > 100) {
    res.status(400).json({ message: "Name must be between 2 and 100 characters" });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ message: "Please provide a valid email address" });
    return;
  }

  if (typeof password !== "string" || password.length < 6) {
    res.status(400).json({ message: "Password must be at least 6 characters" });
    return;
  }

  if (role !== undefined && !ALLOWED_ROLES.includes(role)) {
    res.status(400).json({ message: "Role must be either 'user' or 'admin'" });
    return;
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  next();
};

export const validateLogin = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { email, password } = req.body ?? {};

  if (!isValidEmail(email)) {
    res.status(400).json({ message: "Please provide a valid email address" });
    return;
  }

  if (!isNonEmptyString(password)) {
    res.status(400).json({ message: "Password is required" });
    return;
  }

  req.body.email = email.trim().toLowerCase();
  next();
};

export const validateResetPassword = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { email, newPassword } = req.body ?? {};

  if (!isValidEmail(email)) {
    res.status(400).json({ message: "Please provide a valid email address" });
    return;
  }

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    res.status(400).json({ message: "New password must be at least 6 characters" });
    return;
  }

  req.body.email = email.trim().toLowerCase();
  next();
};

export const validateChangePassword = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { currentPassword, newPassword } = req.body ?? {};

  if (!isNonEmptyString(currentPassword)) {
    res.status(400).json({ message: "Current password is required" });
    return;
  }

  if (typeof newPassword !== "string" || newPassword.length < 6) {
    res.status(400).json({ message: "New password must be at least 6 characters" });
    return;
  }

  next();
};

export const validateUpdateProfile = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { name, email } = req.body ?? {};

  if (!isNonEmptyString(name) || name.trim().length < 2 || name.trim().length > 100) {
    res.status(400).json({ message: "Name must be between 2 and 100 characters" });
    return;
  }

  if (!isValidEmail(email)) {
    res.status(400).json({ message: "Please provide a valid email address" });
    return;
  }

  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  next();
};
