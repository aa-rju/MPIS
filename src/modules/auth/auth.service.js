/**
 * src/modules/auth/auth.service.js
 *
 * AUTH BUSINESS LOGIC
 * --------------------
 * Services contain ALL business logic.
 * They know NOTHING about HTTP (no req, no res, no status codes).
 * They throw AppError subclasses — the error handler maps these to HTTP codes.
 *
 * This means services are purely testable functions:
 *   const user = await loginUser({ email, password })
 * No mocking of req/res needed.
 */

const prisma = require("../../lib/prisma");
const bcrypt = require("bcrypt");
const generateToken = require("../../lib/jwt");
const { ConflictError, UnauthorizedError } = require("../../lib/errors");

const BCRYPT_ROUNDS = 12; // 10 is fine, 12 is production standard (slightly slower, much harder to crack)

/**
 * Create a new user — admin only.
 * Called from auth.controller, protected by authorize("ADMIN") in routes.
 */
const createUser = async ({ name, email, password, role }) => {
  // Check duplicate before hashing (fast path)
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new ConflictError("A user with this email already exists");

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  const user = await prisma.user.create({
    data: { name, email, passwordHash, role },
    // SECURITY: never return passwordHash — ever
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isActive: true,
      createdAt: true,
    },
  });

  return user;
};

/**
 * Authenticate a user with email + password.
 * Returns { token, user } on success.
 *
 * SECURITY NOTE on error messages:
 * We return the same message ("Invalid credentials") for both
 * "user not found" and "wrong password".
 * Why? If we say "user not found", attackers can enumerate valid emails.
 * Generic message prevents user enumeration attacks.
 */
const loginUser = async ({ email, password }) => {
  const user = await prisma.user.findUnique({ where: { email } });

  // Timing-safe: always run bcrypt even if user not found
  // This prevents timing attacks that could reveal if an email exists
  const passwordHash = user?.passwordHash ?? "$2b$12$invalidhashtopreventtimingattack";
  const valid = await bcrypt.compare(password, passwordHash);

  if (!user || !user.isActive || !valid) {
    throw new UnauthorizedError("Invalid credentials");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

module.exports = { createUser, loginUser };