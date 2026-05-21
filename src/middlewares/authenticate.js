/**
 * src/middlewares/authenticate.js
 *
 * UPGRADE FROM ORIGINAL:
 * ----------------------
 * Original only decoded JWT and set req.user = decoded payload.
 * Problem: JWT payload can be stale — user deactivated after token issued,
 * role changed, etc. We need to verify user still exists and is active.
 *
 * TRADEOFF:
 * This adds 1 DB query per authenticated request. For an internal ops system
 * with dozens of users, this is totally fine. For a 10M user public app,
 * you'd cache the user object in Redis with a short TTL.
 *
 * DECISION: Load fresh user from DB on every request.
 * This ensures deactivated users are immediately locked out (not just after token expiry).
 */

const jwt = require("jsonwebtoken");
const prisma = require("../lib/prisma");
const { UnauthorizedError } = require("../lib/errors");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("No token provided");
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      // Pass JWT errors to error handler which maps them to 401
      throw err;
    }

    // Load fresh user from DB — catches deactivated users and role changes
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, name: true, email: true, role: true, isActive: true },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedError("Account not found or deactivated");
    }

    // Attach fresh user to request — everything downstream uses this
    req.user = user;
    next();
  } catch (err) {
    next(err); // Pass to centralized error handler
  }
};

module.exports = authenticate;