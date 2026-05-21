/**
 * src/middlewares/requestId.js
 *
 * WHY REQUEST IDs?
 * ----------------
 * In production, when a user reports "something broke at 3pm",
 * you need to find that specific request in logs.
 *
 * Every request gets a unique ID. You log it. When error occurs,
 * the error log includes the ID. User sees the ID. You grep logs.
 *
 * Simple but critical for production debugging.
 */

const { randomUUID } = require("crypto");

const requestId = (req, res, next) => {
  req.id = randomUUID();
  res.setHeader("X-Request-Id", req.id); // client can see it too (useful for support)
  next();
};

module.exports = requestId;