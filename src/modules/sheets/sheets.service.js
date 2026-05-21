/**
 * src/modules/sheets/sheets.service.js
 *
 * SheetDefinition = a "virtual sheet" that maps to a module in the system.
 * Examples: "Diesel Report", "Inventory", "Maintenance Log"
 *
 * Admin creates sheet definitions. Then grants permissions to users.
 * This decouples the concept of "what data exists" from "who can see it".
 */

const prisma = require("../../lib/prisma");
const { NotFoundError, ConflictError } = require("../../lib/errors");

const SHEET_SELECT = {
  id: true,
  name: true,
  description: true,
  moduleKey: true,
  isActive: true,
  createdAt: true,
};

const getAllSheets = async () => {
  return prisma.sheetDefinition.findMany({
    where: { isActive: true },
    select: SHEET_SELECT,
    orderBy: { name: "asc" },
  });
};

const getSheetById = async (id) => {
  const sheet = await prisma.sheetDefinition.findUnique({
    where: { id },
    select: {
      ...SHEET_SELECT,
      permissions: {
        select: {
          action: true,
          user: { select: { id: true, name: true, email: true, role: true } },
        },
      },
    },
  });
  if (!sheet || !sheet.isActive) throw new NotFoundError("Sheet not found");
  return sheet;
};

const createSheet = async ({ name, description, moduleKey }) => {
  const existing = await prisma.sheetDefinition.findUnique({ where: { moduleKey } });
  if (existing) throw new ConflictError(`A sheet with moduleKey "${moduleKey}" already exists`);

  return prisma.sheetDefinition.create({
    data: { name, description, moduleKey },
    select: SHEET_SELECT,
  });
};

const updateSheet = async (id, { name, description }) => {
  const sheet = await prisma.sheetDefinition.findUnique({ where: { id } });
  if (!sheet) throw new NotFoundError("Sheet not found");

  return prisma.sheetDefinition.update({
    where: { id },
    data: {
      ...(name !== undefined && { name }),
      ...(description !== undefined && { description }),
    },
    select: SHEET_SELECT,
  });
};

const deleteSheet = async (id) => {
  const sheet = await prisma.sheetDefinition.findUnique({ where: { id } });
  if (!sheet) throw new NotFoundError("Sheet not found");

  // Soft delete — deactivate instead of hard delete to preserve permission history
  await prisma.sheetDefinition.update({
    where: { id },
    data: { isActive: false },
  });

  return { message: "Sheet deactivated" };
};

/**
 * Get sheets accessible by a specific user.
 * Used for non-admin users to see what they have access to.
 */
const getSheetsForUser = async (userId) => {
  const permissions = await prisma.sheetPermission.findMany({
    where: { userId },
    select: {
      action: true,
      sheet: { select: SHEET_SELECT },
    },
  });

  // Group by sheet, collect all actions per sheet
  const sheetMap = new Map();
  for (const p of permissions) {
    if (!p.sheet.isActive) continue;
    if (!sheetMap.has(p.sheet.id)) {
      sheetMap.set(p.sheet.id, { ...p.sheet, actions: [] });
    }
    sheetMap.get(p.sheet.id).actions.push(p.action);
  }

  return Array.from(sheetMap.values());
};

module.exports = {
  getAllSheets,
  getSheetById,
  createSheet,
  updateSheet,
  deleteSheet,
  getSheetsForUser,
};