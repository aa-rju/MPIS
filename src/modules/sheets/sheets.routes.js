/**
 * src/modules/sheets/sheets.routes.js
 *
 * Read the middleware chains — they tell the full security story:
 *
 * GET /         → any authenticated user (admins see all, others see their own)
 * GET /:id      → admin only (detail view with permissions list)
 * POST /        → admin only
 * PATCH /:id    → admin only
 * DELETE /:id   → admin only
 */

const express = require("express");
const router = express.Router();
const authenticate = require("../../middlewares/authenticate");
const authorize = require("../../middlewares/authorize");
const {
  listSheets,
  getSheet,
  createSheetHandler,
  updateSheetHandler,
  deleteSheetHandler,
} = require("./sheets.controller");

router.use(authenticate);

router.get("/", listSheets);
router.get("/:id", authorize("ADMIN"), getSheet);
router.post("/", authorize("ADMIN"), createSheetHandler);
router.patch("/:id", authorize("ADMIN"), updateSheetHandler);
router.delete("/:id", authorize("ADMIN"), deleteSheetHandler);

module.exports = router;