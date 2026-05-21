/**
 * src/middlewares/validate.js
 *
 * REQUEST VALIDATION MIDDLEWARE
 * ------------------------------
 * Every request entering the backend must be validated BEFORE reaching the service.
 * Services should only receive clean, typed, validated data.
 *
 * We use Zod — a TypeScript-first schema validation library that works great in JS.
 *
 * WHY VALIDATE AT THE ROUTE LEVEL?
 * ----------------------------------
 * The HTTP boundary is the ONLY place you can trust nothing.
 * Validating inside the service is too late — you've already parsed the input.
 * Validating in the controller mixes concerns.
 * Validating at the route level via middleware is clean, reusable, and testable.
 *
 * USAGE:
 * ------
 * const { loginSchema } = require("../modules/auth/auth.schema")
 * router.post("/login", validate(loginSchema), login)
 *
 * If validation fails → 400 with field-level error messages automatically.
 * If validation passes → req.body is replaced with the parsed (safe) data.
 */

const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        errors: result.error.errors.map((e) => ({
          field: e.path.join("."),
          message: e.message,
        })),
      });
    }

    // Replace req.body with the parsed (cleaned) data
    // Zod strips unknown fields by default — this is a security feature
    // (prevents extra fields from being passed through)
    req.body = result.data;
    next();
  };
};

module.exports = validate;