/**
 * src/modules/auth/auth.routes.js
 *
 * ROUTE FILE RESPONSIBILITY:
 * Define the route, attach middlewares in the correct ORDER, call controller.
 * Order matters: authenticate → authorize → validate → controller
 *
 * Note how clean this reads — you can understand the security model
 * of every endpoint just by reading the middleware chain.
 */

const express = require("express");
const router = express.Router();
const { login, createUserHandler } = require("./auth.controller");
const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const validate = require("../../middlewares/validate");
const { loginSchema, createUserSchema } = require("./auth.schema");

// Public — anyone can attempt login
// validate() ensures email + password are present and correctly shaped
router.post("/login", validate(loginSchema), login);

// ADMIN only — create a new user
// Chain: verify token → verify role is ADMIN → validate body → create user
router.post(
  "/users",
  authenticate,
  authorize("ADMIN"),
  validate(createUserSchema),
  createUserHandler
);

module.exports = router;