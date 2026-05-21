/**
 * src/lib/errors.js
 *
 * WHY CUSTOM ERROR CLASSES?
 * --------------------------
 * In a layered architecture, services throw errors with no knowledge of HTTP.
 * The centralized error handler in app.js catches them and maps them to HTTP codes.
 *
 * Without this, you'd have:
 *   if (something) return res.status(404).json({ message: "Not found" })  // in every service
 *
 * With this pattern:
 *   if (something) throw new NotFoundError("Sheet not found")  // in service
 *   → error handler automatically sends 404
 *
 * This keeps services HTTP-agnostic and testable.
 */

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // operational = expected errors (validation, not found, forbidden)
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
    this.name = "ValidationError";
  }
}

class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, 401);
    this.name = "UnauthorizedError";
  }
}

class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, 403);
    this.name = "ForbiddenError";
  }
}

class NotFoundError extends AppError {
  constructor(message = "Not found") {
    super(message, 404);
    this.name = "NotFoundError";
  }
}

class ConflictError extends AppError {
  constructor(message) {
    super(message, 409);
    this.name = "ConflictError";
  }
}

module.exports = {
  AppError,
  ValidationError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
};