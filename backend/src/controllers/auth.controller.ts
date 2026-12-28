import { Request, Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware";
import {
  changePassword,
  deleteUserById,
  getAllUsers,
  loginUser,
  resetPassword,
  ServiceError,
  signupUser,
  updateProfile,
} from "../services/user.service";

const handleControllerError = (res: Response, error: unknown): void => {
  if (error instanceof ServiceError) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
};

export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password } = req.body;
    const user = await signupUser({ name, email, password, role: "user" });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const result = await loginUser({ email, password });

    res.status(200).json({
      message: "Login successful",
      ...result,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const forgotPassword = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { email, newPassword } = req.body;
    const user = await resetPassword({ email, newPassword });

    res.status(200).json({
      message: "Password updated successfully",
      user,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const getAllUsersController = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const users = await getAllUsers();
    res.status(200).json({ users });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const deleteUserController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    await deleteUserById(Number(req.params.id));
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const changePasswordController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { currentPassword, newPassword } = req.body;
    await changePassword(req.user.id, currentPassword, newPassword);

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    handleControllerError(res, error);
  }
};

export const updateProfileController = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { name, email } = req.body;
    const user = await updateProfile(req.user.id, name, email);

    res.status(200).json({
      message: "Profile updated successfully",
      user,
    });
  } catch (error) {
    handleControllerError(res, error);
  }
};
