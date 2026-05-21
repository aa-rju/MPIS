/**
 * maintenance.service.js
 * Repair and service records for every asset.
 * Employee records the work → Supervisor verifies → Admin sees all.
 */
const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const SELECT = {
  id: true, assetId: true,
  asset: { select: { id: true, name: true, type: true } },
  driverName: true, partSerialNo: true, cost: true,
  remarks: true, verified: true, createdAt: true,
};

const getAll = async ({ assetId, verified } = {}) => {
  const where = {};
  if (assetId)             where.assetId  = assetId;
  if (verified !== undefined) where.verified = verified === "true";
  return prisma.maintenanceReport.findMany({ where, select: SELECT, orderBy: { createdAt: "desc" } });
};

const getById = async (id) => {
  const r = await prisma.maintenanceReport.findUnique({ where: { id }, select: SELECT });
  if (!r) throw new NotFoundError("Maintenance record not found");
  return r;
};

const create = async ({ assetId, driverName, partSerialNo, cost, remarks }) => {
  if (!assetId) throw new ValidationError("Asset is required");
  const asset = await prisma.asset.findUnique({ where: { id: assetId } });
  if (!asset) throw new NotFoundError("Asset not found");
  const costNum = parseFloat(cost);
  if (isNaN(costNum) || costNum < 0) throw new ValidationError("Cost must be a non-negative number");
  return prisma.maintenanceReport.create({
    data: {
      assetId,
      driverName:   driverName?.trim() || null,
      partSerialNo: partSerialNo?.trim() || null,
      cost:         costNum,
      remarks:      remarks?.trim() || null,
      verified:     false,
    },
    select: SELECT,
  });
};

const update = async (id, data) => {
  if (!(await prisma.maintenanceReport.findUnique({ where: { id } }))) throw new NotFoundError("Record not found");
  const payload = {};
  if (data.driverName   !== undefined) payload.driverName   = data.driverName   || null;
  if (data.partSerialNo !== undefined) payload.partSerialNo = data.partSerialNo || null;
  if (data.remarks      !== undefined) payload.remarks      = data.remarks      || null;
  if (data.cost         !== undefined) {
    const c = parseFloat(data.cost);
    if (isNaN(c) || c < 0) throw new ValidationError("Cost must be non-negative");
    payload.cost = c;
  }
  return prisma.maintenanceReport.update({ where: { id }, data: payload, select: SELECT });
};

// Supervisor verifies the work was actually done
const verify = async (id) => {
  const r = await prisma.maintenanceReport.findUnique({ where: { id } });
  if (!r) throw new NotFoundError("Record not found");
  if (r.verified) throw new ValidationError("Already verified");
  return prisma.maintenanceReport.update({ where: { id }, data: { verified: true }, select: SELECT });
};

const remove = async (id) => {
  if (!(await prisma.maintenanceReport.findUnique({ where: { id } }))) throw new NotFoundError("Record not found");
  await prisma.maintenanceReport.delete({ where: { id } });
  return { message: "Maintenance record deleted" };
};

// Total maintenance cost per asset — useful for asset health view
const getCostByAsset = async () => {
  const records = await prisma.maintenanceReport.findMany({
    select: { assetId: true, cost: true, asset: { select: { name: true } } },
  });
  const totals = {};
  records.forEach(({ assetId, cost, asset }) => {
    if (!totals[assetId]) totals[assetId] = { assetId, assetName: asset.name, totalCost: 0, count: 0 };
    totals[assetId].totalCost += parseFloat(cost);
    totals[assetId].count++;
  });
  return Object.values(totals)
    .map((t) => ({ ...t, totalCost: t.totalCost.toFixed(2) }))
    .sort((a, b) => b.totalCost - a.totalCost);
};

module.exports = { getAll, getById, create, update, verify, remove, getCostByAsset };