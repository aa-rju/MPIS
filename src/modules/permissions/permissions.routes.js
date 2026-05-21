/**
 * src/modules/permissions/permissions.routes.js
 *
 * ALL permission management is ADMIN only.
 * This is where an admin grants/revokes sheet access for supervisors and employees.
 *
 * API:
 * POST   /permissions/grant         → grant one permission
 * POST   /permissions/revoke        → revoke one permission
 * POST   /permissions/sync          → replace all permissions for user+sheet (checkbox UI)
 * GET    /permissions/sheet/:sheetId → see who has access to a sheet
 * GET    /permissions/user/:userId   → see what sheets a user can access
 */

const express = require("express");
const router = express.Router();
const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const {
  grantHandler,
  revokeHandler,
  getBySheetHandler,
  getByUserHandler,
  syncHandler,
} = require("./permissions.controller");

router.use(authenticate);
router.use(authorize("ADMIN")); // ALL permission routes are admin-only

router.post("/grant", grantHandler);
router.post("/revoke", revokeHandler);
router.post("/sync", syncHandler);
router.get("/sheet/:sheetId", getBySheetHandler);
router.get("/user/:userId", getByUserHandler);

module.exports = router;