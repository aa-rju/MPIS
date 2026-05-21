/**
 * src/modules/assets/assets.routes.js
 *
 * ─── HOW THE URL PATTERN WORKS ─────────────────────────────────────────────
 *
 * All asset routes follow this pattern:
 *   /api/assets/:sheetId/...
 *
 * The :sheetId is the ID of the SheetDefinition record for "Assets".
 * This is what canAccess() reads to check permissions.
 *
 * Example flow for GET /api/assets/clx123abc/all:
 *   1. authenticate  → verify JWT, load fresh user from DB → req.user = { id, role }
 *   2. canAccess('READ') → if ADMIN, skip. Otherwise check SheetPermission exists
 *                          for (req.user.id, req.params.sheetId, 'READ')
 *   3. listAssets    → call service → return data
 *
 * ─── PERMISSION MAP ─────────────────────────────────────────────────────────
 *
 * READ   → view the list and details
 * INPUT  → create a new asset
 * EDIT   → update name/serial/type, reactivate
 * DELETE → deactivate (soft delete)
 *
 * ADMIN always bypasses — this is handled inside canAccess() itself.
 * You never need to add authorize("ADMIN") in addition to canAccess().
 *
 * ─── ROUTE NAMING CONVENTION ────────────────────────────────────────────────
 *
 * We namespace all asset routes under /api/assets.
 * The router is mounted in app.js at that prefix.
 *
 * Inside this router, paths start AFTER that prefix.
 * So router.get("/:sheetId") means the full URL is /api/assets/:sheetId
 */

const express = require("express");
const router = express.Router();

const authenticate = require("../../middlewares/authenticate");
const canAccess = require("../../middlewares/canAccess");
const {
  listAssets,
  getAsset,
  createAssetHandler,
  updateAssetHandler,
  deactivateAssetHandler,
  reactivateAssetHandler,
} = require("./assets.controller");

// ─── All routes require a logged-in user ────────────────────────────────────
// router.use(authenticate) applies authenticate to EVERY route in this file.
// This is cleaner than adding `authenticate` to every individual route.
router.use(authenticate);

// ─── Routes ─────────────────────────────────────────────────────────────────

/**
 * GET /api/assets/:sheetId
 * List all active assets. Optional ?type=TRUCK filter.
 * canAccess("READ") = user must have READ permission on this sheet.
 */
router.get("/:sheetId", canAccess("READ"), listAssets);

/**
 * GET /api/assets/:sheetId/:id
 * Get single asset detail with usage counts.
 */
router.get("/:sheetId/:id", canAccess("READ"), getAsset);

/**
 * POST /api/assets/:sheetId
 * Create new asset.
 * canAccess("INPUT") = user must have INPUT permission.
 */
router.post("/:sheetId", canAccess("INPUT"), createAssetHandler);

/**
 * PATCH /api/assets/:sheetId/:id
 * Update asset fields (partial — only fields in body are changed).
 */
router.patch("/:sheetId/:id", canAccess("EDIT"), updateAssetHandler);

/**
 * DELETE /api/assets/:sheetId/:id
 * Soft delete — sets isActive = false.
 * Why use DELETE verb for a soft delete? Because the effect from the
 * client's perspective is the same: the asset disappears from lists.
 * The implementation detail (soft vs hard) is hidden in the service.
 */
router.delete("/:sheetId/:id", canAccess("DELETE"), deactivateAssetHandler);

/**
 * PATCH /api/assets/:sheetId/:id/reactivate
 * Reactivate a deactivated asset.
 * We use PATCH (not POST) because we're modifying an existing resource,
 * not creating a new one.
 * EDIT permission required — it's a modification operation.
 */
router.patch("/:sheetId/:id/reactivate", canAccess("EDIT"), reactivateAssetHandler);

module.exports = router;