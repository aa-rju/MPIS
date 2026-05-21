/**
 * src/modules/assets/assets.service.js
 *
 * ─── WHAT IS A SERVICE? ────────────────────────────────────────────────────
 * A service is a file that contains ONLY business logic.
 * It knows nothing about HTTP — no req, no res, no status codes.
 * It receives plain data (strings, numbers, objects) and returns plain data.
 * It throws AppError subclasses when something is wrong.
 *
 * WHY THIS MATTERS:
 * If business logic lives in the controller, it's coupled to HTTP.
 * You can't reuse it in a CLI script, a cron job, or a test without mocking req/res.
 * Services are pure functions — easily testable, easily reusable.
 *
 * ─── WHAT DOES THIS MODULE DO? ─────────────────────────────────────────────
 * Assets = Trucks, Machines, Vehicles owned by the plant.
 * Other modules (Diesel Dispense, Maintenance) reference assets by their ID.
 * That's why we build Assets FIRST — it's a dependency of other modules.
 *
 * ─── SOFT DELETE PATTERN ───────────────────────────────────────────────────
 * We use soft delete (isActive = false) instead of hard DELETE.
 *
 * WHY? Imagine you delete a truck. Now the Diesel Dispense records that
 * reference that truck have a broken foreign key — or worse, they cascade
 * delete and you lose fuel history. Soft delete preserves all history.
 *
 * Inactive assets are hidden from normal lists but still exist in the DB.
 */

const prisma = require("../../lib/prisma");
const { NotFoundError, ConflictError, ValidationError } = require("../../lib/errors");

// ─── CONSTANTS ──────────────────────────────────────────────────────────────

const VALID_ASSET_TYPES = ["TRUCK", "MACHINE", "VEHICLE"];

/**
 * ASSET_SELECT defines WHICH fields Prisma returns.
 *
 * WHY NOT SELECT *?
 * Explicit selects are safer and faster:
 * - Safer: if you add a sensitive column later (e.g. internalNotes), it won't
 *   accidentally appear in API responses.
 * - Faster: PostgreSQL only fetches columns you need.
 *
 * We define this once and reuse it everywhere → no risk of one function
 * returning different fields than another.
 */
const ASSET_SELECT = {
  id: true,
  name: true,
  serialNo: true,
  registrationNo: true,
  type: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
};

// ─── SERVICE FUNCTIONS ───────────────────────────────────────────────────────

/**
 * Get all active assets.
 * Sorted by type then name — alphabetical within each type group.
 *
 * LESSON: Always sort data in the DB, not in JavaScript.
 * DB sort: one operation on an index = microseconds.
 * JS sort: load all rows into memory, then sort = slower, uses more RAM.
 */
const getAllAssets = async () => {
  return prisma.asset.findMany({
    where: { isActive: true },
    select: ASSET_SELECT,
    orderBy: [{ type: "asc" }, { name: "asc" }],
  });
};

/**
 * Get a single asset by ID.
 * Also returns related counts — useful for the detail view.
 *
 * _count is a Prisma feature that counts related records without
 * fetching all of them. It's a single SQL LEFT JOIN, not N queries.
 */
const getAssetById = async (id) => {
  const asset = await prisma.asset.findUnique({
    where: { id },
    select: {
      ...ASSET_SELECT,
      // How many fuel dispense records this asset has
      _count: {
        select: {
          fuelLogs: true,
          maintenance: true,
        },
      },
    },
  });

  if (!asset) throw new NotFoundError("Asset not found");
  return asset;
};

/**
 * Create a new asset.
 *
 * VALIDATION PATTERN:
 * We validate in the service, not just the route schema.
 * Why? Defense in depth — if someone calls the service directly (CLI, test),
 * validation still protects you.
 *
 * CONFLICT DETECTION:
 * serialNo must be unique. We check before inserting.
 * Prisma would also throw a P2002 error, but our check gives a cleaner message.
 */
const createAsset = async ({ name, serialNo, registrationNo, type }) => {
  // Validate type enum
  if (!VALID_ASSET_TYPES.includes(type)) {
    throw new ValidationError(
      `Invalid asset type. Must be one of: ${VALID_ASSET_TYPES.join(", ")}`
    );
  }

  // Check serial number uniqueness (only if provided)
  if (serialNo) {
    const existing = await prisma.asset.findUnique({ where: { serialNo } });
    if (existing) {
      throw new ConflictError(
        `An asset with serial number "${serialNo}" already exists`
      );
    }
  }

  return prisma.asset.create({
    data: {
      name,
      serialNo: serialNo || null,       // store null, not empty string ""
      registrationNo: registrationNo || null,
      type,
    },
    select: ASSET_SELECT,
  });
};

/**
 * Update an asset's details.
 *
 * PARTIAL UPDATE PATTERN:
 * `...( field !== undefined && { field: value } )`
 *
 * This means: only include this field in the update if the caller provided it.
 * If the frontend sends { name: "New Name" }, we only update name.
 * We don't accidentally clear registrationNo just because it wasn't sent.
 *
 * This is called a "partial update" or PATCH semantics.
 * (PUT would require all fields; PATCH means "update only what I send".)
 */
const updateAsset = async (id, { name, serialNo, registrationNo, type }) => {
  // Confirm asset exists first
  const existing = await prisma.asset.findUnique({ where: { id } });
  if (!existing) throw new NotFoundError("Asset not found");

  // Validate type if it's being changed
  if (type !== undefined && !VALID_ASSET_TYPES.includes(type)) {
    throw new ValidationError(
      `Invalid asset type. Must be one of: ${VALID_ASSET_TYPES.join(", ")}`
    );
  }

  // If serialNo is being changed, check it's not already taken by another asset
  if (serialNo !== undefined && serialNo !== existing.serialNo) {
    const conflict = await prisma.asset.findUnique({ where: { serialNo } });
    // conflict.id !== id means it's a DIFFERENT asset with that serial number
    if (conflict && conflict.id !== id) {
      throw new ConflictError(
        `Serial number "${serialNo}" is already used by another asset`
      );
    }
  }

  return prisma.asset.update({
    where: { id },
    data: {
      ...(name !== undefined && { name }),
      ...(serialNo !== undefined && { serialNo }),
      ...(registrationNo !== undefined && { registrationNo }),
      ...(type !== undefined && { type }),
    },
    select: ASSET_SELECT,
  });
};

/**
 * Soft delete — set isActive = false.
 *
 * WHY NOT HARD DELETE?
 * Assets are referenced by:
 *   - FuelDispenseLog (which fuel went to which asset on which day)
 *   - MaintenanceReport (which repairs were done to which asset)
 *
 * Hard deleting a truck would either:
 *   a) Fail with a foreign key constraint error (if you have ON DELETE RESTRICT)
 *   b) Cascade delete all fuel and maintenance history (if ON DELETE CASCADE)
 *
 * Both are bad. Soft delete keeps the history intact.
 * The asset just disappears from active lists and dropdowns.
 */
const deactivateAsset = async (id) => {
  const asset = await prisma.asset.findUnique({ where: { id } });
  if (!asset) throw new NotFoundError("Asset not found");
  if (!asset.isActive) throw new ValidationError("Asset is already deactivated");

  await prisma.asset.update({
    where: { id },
    data: { isActive: false },
  });

  return { message: `Asset "${asset.name}" has been deactivated` };
};

/**
 * Reactivate a previously deactivated asset.
 * Useful when a repaired truck comes back into service.
 */
const reactivateAsset = async (id) => {
  const asset = await prisma.asset.findUnique({ where: { id } });
  if (!asset) throw new NotFoundError("Asset not found");
  if (asset.isActive) throw new ValidationError("Asset is already active");

  return prisma.asset.update({
    where: { id },
    data: { isActive: true },
    select: ASSET_SELECT,
  });
};

/**
 * Get assets filtered by type — used by Diesel Dispense form (only show TRUCKs).
 * Also includes inactive assets so historical records remain valid.
 */
const getAssetsByType = async (type) => {
  if (!VALID_ASSET_TYPES.includes(type)) {
    throw new ValidationError(`Invalid type. Must be: ${VALID_ASSET_TYPES.join(", ")}`);
  }

  return prisma.asset.findMany({
    where: { type },
    select: ASSET_SELECT,
    orderBy: { name: "asc" },
  });
};

module.exports = {
  getAllAssets,
  getAssetById,
  createAsset,
  updateAsset,
  deactivateAsset,
  reactivateAsset,
  getAssetsByType,
};