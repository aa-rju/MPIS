/**
 * src/modules/permissions/permissions.service.js
 *
 * PERMISSION MANAGEMENT — Admin Only
 * ------------------------------------
 * This is where the admin grants or revokes access to sheets.
 *
 * DATA MODEL:
 * SheetPermission { userId, sheetId, action }
 * One row = one capability. To give READ + INPUT, you insert 2 rows.
 *
 * WHY NOT STORE AS A JSON ARRAY?
 * --------------------------------
 * { userId, sheetId, actions: ["READ", "INPUT"] }
 *
 * JSON arrays can't be indexed efficiently.
 * Adding/removing a single action would require reading + rewriting the whole array.
 * With one-row-per-action: adding = INSERT, removing = DELETE. Clean and indexed.
 *
 * SCALABILITY NOTE:
 * This table will have ~(users × sheets × 4 actions) rows.
 * For an internal system with 50 users and 20 sheets: 50 × 20 × 4 = 4,000 rows.
 * Trivially small. Even at 100x scale, it's 400,000 rows — PostgreSQL handles billions.
 */

const prisma = require("../../lib/prisma");
const { NotFoundError, ConflictError } = require("../../lib/errors");

const VALID_ACTIONS = ["READ", "INPUT", "EDIT", "DELETE"];

/**
 * Grant a permission: give userId the ability to perform action on sheetId.
 */
const grantPermission = async ({ userId, sheetId, action }) => {
  // Validate action value
  if (!VALID_ACTIONS.includes(action)) {
    throw new Error(`Invalid action. Must be one of: ${VALID_ACTIONS.join(", ")}`);
  }

  // Verify user exists
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new NotFoundError("User not found");

  // Verify sheet exists
  const sheet = await prisma.sheetDefinition.findUnique({ where: { id: sheetId } });
  if (!sheet || !sheet.isActive) throw new NotFoundError("Sheet not found");

  // upsert = create if not exists, ignore if already exists
  // Prevents duplicate permission errors — idempotent operation
  const permission = await prisma.sheetPermission.upsert({
    where: {
      userId_sheetId_action: { userId, sheetId, action },
    },
    update: {}, // nothing to update — row existing is enough
    create: { userId, sheetId, action },
    include: {
      user: { select: { id: true, name: true, email: true } },
      sheet: { select: { id: true, name: true } },
    },
  });

  return permission;
};

/**
 * Revoke a permission: remove userId's ability to perform action on sheetId.
 */
const revokePermission = async ({ userId, sheetId, action }) => {
  const permission = await prisma.sheetPermission.findUnique({
    where: { userId_sheetId_action: { userId, sheetId, action } },
  });

  if (!permission) throw new NotFoundError("Permission not found");

  await prisma.sheetPermission.delete({
    where: { userId_sheetId_action: { userId, sheetId, action } },
  });

  return { message: "Permission revoked" };
};

/**
 * Get all permissions for a specific sheet (admin view).
 * Returns grouped by user for readability.
 */
const getPermissionsForSheet = async (sheetId) => {
  const sheet = await prisma.sheetDefinition.findUnique({ where: { id: sheetId } });
  if (!sheet) throw new NotFoundError("Sheet not found");

  const permissions = await prisma.sheetPermission.findMany({
    where: { sheetId },
    include: {
      user: { select: { id: true, name: true, email: true, role: true } },
    },
    orderBy: { userId: "asc" },
  });

  // Group by user for cleaner API response
  const userMap = new Map();
  for (const p of permissions) {
    if (!userMap.has(p.userId)) {
      userMap.set(p.userId, { user: p.user, actions: [] });
    }
    userMap.get(p.userId).actions.push(p.action);
  }

  return {
    sheet: { id: sheet.id, name: sheet.name },
    userPermissions: Array.from(userMap.values()),
  };
};

/**
 * Get all permissions for a specific user (admin view).
 */
const getPermissionsForUser = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) throw new NotFoundError("User not found");

  const permissions = await prisma.sheetPermission.findMany({
    where: { userId },
    include: {
      sheet: { select: { id: true, name: true, moduleKey: true } },
    },
  });

  // Group by sheet
  const sheetMap = new Map();
  for (const p of permissions) {
    if (!sheetMap.has(p.sheetId)) {
      sheetMap.set(p.sheetId, { sheet: p.sheet, actions: [] });
    }
    sheetMap.get(p.sheetId).actions.push(p.action);
  }

  return {
    user,
    sheetPermissions: Array.from(sheetMap.values()),
  };
};

/**
 * Bulk grant: give a user multiple actions on a sheet at once.
 * Convenience endpoint for admin UI.
 */
const bulkGrantPermissions = async ({ userId, sheetId, actions }) => {
  const results = await Promise.all(
    actions.map((action) => grantPermission({ userId, sheetId, action }))
  );
  return results;
};

/**
 * Replace all permissions for a user on a sheet.
 * Admin passes the full desired list of actions — we sync to match.
 * Useful for the "edit permissions" UI — checkbox grid.
 */
const syncPermissions = async ({ userId, sheetId, actions }) => {
  // Validate all actions first
  const invalid = actions.filter((a) => !VALID_ACTIONS.includes(a));
  if (invalid.length > 0) {
    throw new Error(`Invalid actions: ${invalid.join(", ")}`);
  }

  // Verify user and sheet exist
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new NotFoundError("User not found");
  const sheet = await prisma.sheetDefinition.findUnique({ where: { id: sheetId } });
  if (!sheet || !sheet.isActive) throw new NotFoundError("Sheet not found");

  // Atomic transaction: delete old permissions, insert new ones
  await prisma.$transaction([
    prisma.sheetPermission.deleteMany({ where: { userId, sheetId } }),
    prisma.sheetPermission.createMany({
      data: actions.map((action) => ({ userId, sheetId, action })),
      skipDuplicates: true,
    }),
  ]);

  return getPermissionsForUser(userId);
};

module.exports = {
  grantPermission,
  revokePermission,
  getPermissionsForSheet,
  getPermissionsForUser,
  bulkGrantPermissions,
  syncPermissions,
};