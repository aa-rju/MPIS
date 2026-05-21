/**
 * src/middlewares/canAccess.js
 *
 * SHEET-LEVEL PERMISSION GATE
 * ----------------------------
 * This is the most important middleware in the system.
 *
 * It answers: "Can this user perform action X on sheet Y?"
 *
 * ACTIONS: READ | INPUT | EDIT | DELETE
 *
 * DECISION TREE:
 * 1. Is user ADMIN? → YES, allow everything (admins bypass sheet permissions)
 * 2. Does a SheetPermission row exist for (userId, sheetId, action)? → allow
 * 3. Otherwise → 403 Forbidden
 *
 * USAGE IN ROUTES:
 * ----------------
 * // Sheet ID comes from URL param :sheetId
 * router.get("/:sheetId/rows", authenticate, canAccess("READ"), getRows)
 * router.post("/:sheetId/rows", authenticate, canAccess("INPUT"), addRow)
 * router.patch("/:sheetId/rows/:rowId", authenticate, canAccess("EDIT"), updateRow)
 * router.delete("/:sheetId/rows/:rowId", authenticate, canAccess("DELETE"), deleteRow)
 *
 * WHY NOT JUST CHECK ROLE?
 * -------------------------
 * Role says WHAT you are. Permission says WHAT YOU CAN DO ON A SPECIFIC RESOURCE.
 * "Supervisor" can't read ALL sheets — only the ones admin has shared with them.
 * This is Attribute-Based Access Control (ABAC).
 *
 * PERFORMANCE NOTE:
 * Each canAccess call makes 1 DB query (permission lookup).
 * For an internal system this is fine. If needed later, cache
 * permissions in memory with a short TTL (e.g. 60 seconds).
 */

const prisma = require("../lib/prisma");
const { ForbiddenError, NotFoundError } = require("../lib/errors");

const canAccess = (action) => {
  return async (req, res, next) => {
    try {
      const { user } = req;
      const sheetId = req.params.sheetId;

      if (!sheetId) {
        // Developer mistake — canAccess used on route without :sheetId param
        throw new Error("canAccess middleware requires a :sheetId route parameter");
      }

      // ADMIN bypasses all sheet-level permission checks
      if (user.role === "ADMIN") {
        return next();
      }

      // Verify the sheet exists first
      const sheet = await prisma.sheetDefinition.findUnique({
        where: { id: sheetId },
        select: { id: true, isActive: true },
      });

      if (!sheet || !sheet.isActive) {
        throw new NotFoundError("Sheet not found");
      }

      // Check if this user has the requested permission on this sheet
      const permission = await prisma.sheetPermission.findUnique({
        where: {
          // Compound unique key: userId_sheetId_action
          userId_sheetId_action: {
            userId: user.id,
            sheetId: sheetId,
            action: action,
          },
        },
      });

      if (!permission) {
        throw new ForbiddenError(
          `You do not have ${action} permission on this sheet`
        );
      }

      // Attach sheet to request for use in controller
      req.sheet = sheet;
      next();
    } catch (err) {
      next(err);
    }
  };
};

module.exports = canAccess;