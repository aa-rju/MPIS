/**
 * src/modules/auth/auth.schema.js
 *
 * ZOD SCHEMAS FOR AUTH ENDPOINTS
 * --------------------------------
 * These schemas define the exact shape of valid request bodies.
 * They're used with the validate() middleware in routes.
 *
 * Zod automatically:
 * - Strips unknown fields (security: prevents mass assignment attacks)
 * - Returns typed, clean data
 * - Gives field-level error messages
 *
 * Install Zod: npm install zod
 */

const { z } = require("zod");

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email format")
    .toLowerCase() // normalize before comparing
    .trim(),

  password: z
    .string({ required_error: "Password is required" })
    .min(1, "Password is required"),
});

const createUserSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters")
    .max(100)
    .trim(),

  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email format")
    .toLowerCase()
    .trim(),

  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters")
    .max(100),

  role: z.enum(["ADMIN", "SUPERVISOR", "EMPLOYEE"], {
    errorMap: () => ({ message: "Role must be ADMIN, SUPERVISOR, or EMPLOYEE" }),
  }),
});

module.exports = { loginSchema, createUserSchema };