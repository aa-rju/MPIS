/**
 * raw_material.service.js
 * Records each truck delivery of raw stone/sand/gitti from the quarry.
 * Simple append-only log — entries are never deleted, only corrected.
 */
const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const SELECT = {
  id: true, materialName: true, quantity: true,
  vehicleNo: true, remarks: true, recordedAt: true,
};

const getAll = async ({ from, to, material } = {}) => {
  const where = {};
  if (from || to) {
    where.recordedAt = {};
    if (from) where.recordedAt.gte = new Date(from);
    if (to)   where.recordedAt.lte = new Date(to);
  }
  if (material) where.materialName = { contains: material, mode: "insensitive" };
  return prisma.rawMaterialRecord.findMany({ where, select: SELECT, orderBy: { recordedAt: "desc" } });
};

const getById = async (id) => {
  const r = await prisma.rawMaterialRecord.findUnique({ where: { id }, select: SELECT });
  if (!r) throw new NotFoundError("Record not found");
  return r;
};

const create = async ({ materialName, quantity, vehicleNo, remarks, recordedAt }) => {
  if (!materialName?.trim()) throw new ValidationError("Material name is required");
  const qty = parseFloat(quantity);
  if (isNaN(qty) || qty <= 0) throw new ValidationError("Quantity must be a positive number");
  return prisma.rawMaterialRecord.create({
    data: {
      materialName: materialName.trim(),
      quantity: qty,
      vehicleNo: vehicleNo?.trim() || null,
      remarks: remarks?.trim() || null,
      recordedAt: recordedAt ? new Date(recordedAt) : new Date(),
    },
    select: SELECT,
  });
};

const update = async (id, data) => {
  if (!(await prisma.rawMaterialRecord.findUnique({ where: { id } }))) throw new NotFoundError("Record not found");
  const payload = {};
  if (data.materialName) payload.materialName = data.materialName.trim();
  if (data.quantity !== undefined) {
    const qty = parseFloat(data.quantity);
    if (isNaN(qty) || qty <= 0) throw new ValidationError("Quantity must be positive");
    payload.quantity = qty;
  }
  if (data.vehicleNo !== undefined) payload.vehicleNo = data.vehicleNo || null;
  if (data.remarks   !== undefined) payload.remarks   = data.remarks   || null;
  if (data.recordedAt)              payload.recordedAt = new Date(data.recordedAt);
  return prisma.rawMaterialRecord.update({ where: { id }, data: payload, select: SELECT });
};

const remove = async (id) => {
  if (!(await prisma.rawMaterialRecord.findUnique({ where: { id } }))) throw new NotFoundError("Record not found");
  await prisma.rawMaterialRecord.delete({ where: { id } });
  return { message: "Record deleted" };
};

// Summary: total quantity by material type within a date range
const getSummary = async ({ from, to } = {}) => {
  const where = {};
  if (from || to) {
    where.recordedAt = {};
    if (from) where.recordedAt.gte = new Date(from);
    if (to)   where.recordedAt.lte = new Date(to);
  }
  const records = await prisma.rawMaterialRecord.findMany({ where, select: { materialName: true, quantity: true } });
  const totals = {};
  records.forEach(({ materialName, quantity }) => {
    totals[materialName] = (totals[materialName] || 0) + parseFloat(quantity);
  });
  return Object.entries(totals).map(([material, total]) => ({ material, total: total.toFixed(2) }))
    .sort((a, b) => b.total - a.total);
};

module.exports = { getAll, getById, create, update, remove, getSummary };