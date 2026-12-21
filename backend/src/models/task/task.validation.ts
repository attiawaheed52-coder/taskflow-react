import { NextFunction, Request, Response } from "express";
import { body, param, validationResult } from "express-validator";

export const validateTaskInput = [
  body("title")
    .trim()
    .notEmpty().withMessage("Title is required")
    .isLength({ max: 150 }).withMessage("Title must be at most 150 characters"),

  body("description")
    .optional({ values: "null" })
    .trim()
    .isLength({ max: 1000 }).withMessage("Description must be at most 1000 characters"),

  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed", "overdue"])
    .withMessage("Invalid status"),

  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Invalid priority"),

  body("dueDate")
    .optional()
    .isISO8601().withMessage("Invalid date format, expected YYYY-MM-DD"),

  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }
    next();
  }
];

export const validateTaskUpdate = [
  body("title")
    .optional()
    .trim()
    .notEmpty().withMessage("Title cannot be empty")
    .isLength({ max: 150 }).withMessage("Title must be at most 150 characters"),

  body("description")
    .optional({ values: "null" })
    .trim()
    .isLength({ max: 1000 }).withMessage("Description must be at most 1000 characters"),

  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed", "overdue"])
    .withMessage("Invalid status"),

  body("priority")
    .optional()
    .isIn(["low", "medium", "high"])
    .withMessage("Invalid priority"),

  body("dueDate")
    .optional({ values: "null" })
    .isISO8601().withMessage("Invalid date format, expected YYYY-MM-DD"),

  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }
    next();
  },
];

export const validateTaskId = [
  param("id")
    .isInt().withMessage("Task ID must be a number")
    .toInt(),
  
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        success: false, 
        errors: errors.array() 
      });
    }
    next();
  }
];