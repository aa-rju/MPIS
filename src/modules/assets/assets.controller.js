/**
 * src/modules/assets/assets.controller.js
 *
 * ─── WHAT IS A CONTROLLER? ─────────────────────────────────────────────────
 * The controller is the thin layer between the HTTP world (req/res)
 * and the business logic world (service functions).
 *
 * A controller's ONLY jobs:
 *   1. Extract data from req (body, params, query, user)
 *   2. Call the service function with that data
 *   3. Send the result back as an HTTP response
 *
 * A controller should NEVER contain business logic.
 * "Is this serial number unique?" → that's business logic → goes in the service.
 * "Send a 201 status" → that's HTTP → stays in the controller.
 *
 * ─── ASYNC/AWAIT + ERROR HANDLING ──────────────────────────────────────────
 * Notice: no try/catch anywhere in this file.
 *
 * In Express 5 (which this project uses), async functions that throw errors
 * automatically pass them to next(err) — which sends them to errorHandler.js.
 *
 * In Express 4, you'd need try/catch in every handler, or use a wrapper:
 *   const asyncHandler = fn => (req, res, next) => fn(req,res,next).catch(next)
 *
 * Express 5 removes that boilerplate entirely.
 */

const {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deactivateAsset,
  reactivateAsset,
  getAssetsByType,
} = require("./assets.service");

/**
 * GET /api/assets/:sheetId
 * Returns all active assets.
 * Optional query: ?type=TRUCK|MACHINE|VEHICLE
 */
const listAssets = async (req, res) => {
  // req.query.type comes from URL: /assets/sheet123?type=TRUCK
  const { type } = req.query;

  const assets = type
    ? await getAssetsByType(type.toUpperCase())
    : await getAllAssets();

  res.json(assets);
};

/**
 * GET /api/assets/:sheetId/:id
 * Returns one asset with usage counts (how many fuel/maintenance records).
 */
const getAsset = async (req, res) => {
  // req.params.id is the asset ID (the :id in the URL)
  // Note: req.params.sheetId is also available (set by canAccess middleware)
  const asset = await getAssetById(req.params.id);
  res.json(asset);
};

/**
 * POST /api/assets/:sheetId
 * Create a new asset. Body: { name, serialNo?, registrationNo?, type }
 *
 * HTTP 201 Created = "a new resource was created"
 * HTTP 200 OK = "request succeeded" (used for reads and updates)
 * Always return 201 for successful POST/create operations.
 */
const createAssetHandler = async (req, res) => {
  const { name, serialNo, registrationNo, type } = req.body;
  const asset = await createAsset({ name, serialNo, registrationNo, type });
  res.status(201).json(asset);
};

/**
 * PATCH /api/assets/:sheetId/:id
 * Partial update — only fields sent in body get changed.
 */
const updateAssetHandler = async (req, res) => {
  const asset = await updateAsset(req.params.id, req.body);
  res.json(asset);
};

/**
 * DELETE /api/assets/:sheetId/:id
 * Soft delete — sets isActive = false.
 * Returns a message, not the deleted asset.
 */
const deactivateAssetHandler = async (req, res) => {
  const result = await deactivateAsset(req.params.id);
  res.json(result);
};

/**
 * PATCH /api/assets/:sheetId/:id/reactivate
 * Bring a deactivated asset back into service.
 */
const reactivateAssetHandler = async (req, res) => {
  const asset = await reactivateAsset(req.params.id);
  res.json(asset);
};

module.exports = {
  listAssets,
  getAsset,
  createAssetHandler,
  updateAssetHandler,
  deactivateAssetHandler,
  reactivateAssetHandler,
};