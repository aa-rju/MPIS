const express = require("express");
const router = express.Router();
const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const {
  getUsersHandler,
  getMeHandler,
  updateUserHandler,
  deleteUserHandler,
} = require("./users.controller");

// All user routes require authentication
router.use(authenticate);

// Any authenticated active user
router.get("/me", getMeHandler);

// Admin only
router.get("/", authorize("ADMIN"), getUsersHandler);
router.patch("/:id", authorize("ADMIN"), updateUserHandler);
router.delete("/:id", authorize("ADMIN"), deleteUserHandler);

module.exports = router;