// src/utils/errorHandler.ts
import { Request, Response, NextFunction } from "express";
import { logger } from "./logger";

export class AppError extends Error {
  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

// Middleware xử lý lỗi toàn cục
export const globalErrorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.error(
    `${req.method} ${req.url} - ${err.message} (status: ${err.statusCode})`
  );

  if (process.env.NODE_ENV === "development") {
    return res.status(err.statusCode || 500).json({
      status: "error",
      message: err.message,
      stack: err.stack,
    });
  }

  res.status(err.statusCode || 500).json({
    status: "error",
    message: err.isOperational
      ? err.message
      : "Something went wrong. Please try again later.",
  });
};
