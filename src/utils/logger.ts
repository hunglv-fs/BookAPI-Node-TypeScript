// src/utils/logger.ts
import { createLogger, format, transports } from "winston";

const { combine, timestamp, printf, colorize } = format;

const logFormat = printf(({ level, message, timestamp }) => {
  return `[${timestamp}] ${level}: ${message}`;
});

export const logger = createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: combine(
    colorize(), // thêm màu cho log console
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    logFormat
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

// Nếu không chạy trong môi trường production => log ra console
if (process.env.NODE_ENV !== "production") {
  logger.info("Logger initialized in development mode");
}
