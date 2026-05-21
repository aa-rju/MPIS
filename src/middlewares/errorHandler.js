/**
 * src/middlewares/errorHandler.js
 *
 * WHY A CENTRALIZED ERROR HANDLER?
 * ---------------------------------
 * Without this, every controller does:
 *   } catch (err) { res.status(500).json({ message: err.message }) }
 *
 * Problems:
 *   - Inconsistent response shapes
 *   - Easy to accidentally expose stack traces in production
 *   - Duplicated code in 50 controllers
 *   - No way to log all errors in one place
 *
 * Express error handler: a middleware with 4 arguments (err, req, res, next).
 * Express automatically routes thrown errors here when you call next(err) or
 * when an async handler throws (with express 5+ async support).
 *
 * SECURITY NOTE:
 * In production, never expose stack traces or internal error messages.
 * Only operational errors (isOperational: true) get their message sent to client.
 * Programming errors (bugs) return a generic "Something went wrong" message.
 */

const { AppError } = require("../lib/errors");

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Log every error with request context (in production, use a real logger like winston/pino)
  console.error({
    requestId: req.id,
    method: req.method,
    url: req.url,
    error: err.message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });

  // Operational errors: expected errors we threw ourselves
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Prisma unique constraint violation (e.g. duplicate email)
  if (err.code === "P2002") {
    return res.status(409).json({
      status: "error",
      message: `A record with this ${err.meta?.target?.join(", ")} already exists.`,
    });
  }

  // Prisma record not found
  if (err.code === "P2025") {
    return res.status(404).json({
      status: "error",
      message: "Record not found.",
    });
  }

  // Zod validation errors (if you add Zod later)
  if (err.name === "ZodError") {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
      errors: err.errors.map((e) => ({ field: e.path.join("."), message: e.message })),
    });
  }

  // JWT errors
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ status: "error", message: "Invalid token" });
  }
  if (err.name === "TokenExpiredError") {
    return res.status(401).json({ status: "error", message: "Token expired" });
  }

  // Unknown / programming errors — don't leak details
  return res.status(500).json({
    status: "error",
    message: process.env.NODE_ENV === "development" ? err.message : "Something went wrong",
  });
};

module.exports = errorHandler;