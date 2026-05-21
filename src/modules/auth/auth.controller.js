/**
 * src/modules/auth/auth.controller.js
 *
 * CONTROLLER RESPONSIBILITY:
 * - Parse HTTP request
 * - Call the appropriate service
 * - Send HTTP response
 * - Nothing else.
 *
 * Notice: no try/catch here.
 * Express 5 automatically catches async errors and passes to next().
 * The centralized error handler deals with them.
 * This keeps controllers clean and readable.
 */

const { createUser, loginUser } = require("./auth.service");

// POST /api/auth/login
const login = async (req, res) => {
  const result = await loginUser(req.body);
  res.status(200).json(result);
};

// POST /api/auth/users  — ADMIN only
const createUserHandler = async (req, res) => {
  const user = await createUser(req.body);
  res.status(201).json(user);
};

module.exports = { login, createUserHandler };