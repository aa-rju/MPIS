/**
 * src/middlewares/authorize.js
 *
 * ROLE-BASED GATE — checks if the authenticated user has one of the required roles.
 *
 * Usage in routes:
 *   router.get("/", authenticate, authorize("ADMIN"), getUsers)
 *   router.get("/report", authenticate, authorize("ADMIN", "SUPERVISOR"), getReport)
 *
 * WHY THIS IS NOT ENOUGH ON ITS OWN:
 * ------------------------------------
 * authorize() answers: "Is this user an ADMIN?"
 * It cannot answer: "Can this user READ sheet #42?"
 *
 * For sheet-level access, we use canAccess() middleware (see canAccess.js).
 * Both middlewares work together:
 *   router.get("/:id", authenticate, canAccess("READ"), getSheet)
 *
 * IMPORTANT:
 * authorize() must always come AFTER authenticate() because it reads req.user.
 * Middleware order in Express is sequential — left to right in route definition.
 */

const { ForbiddenError } = require("../lib/errors");

const authorize = (...roles) => {
  return (req, res, next) => {
    // req.user is set by authenticate() middleware
    // If somehow authorize() is called without authenticate(), this will throw clearly
    if (!req.user) {
      return next(new ForbiddenError("Authentication required before authorization"));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ForbiddenError(
          `This action requires one of: ${roles.join(", ")}. Your role: ${req.user.role}`
        )
      );
    }

    next();
  };
};

module.exports = authorize;