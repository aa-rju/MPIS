/**
 * rate_table.service.js
 * Products: sand, gitti, stone dust etc. with VAT pricing.
 * VAT in Nepal = 13% of taxable amount.
 * Soft delete: rates are never hard-deleted — history must be preserved.
 */
const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const VAT_RATE = 0.13;

const SELECT = {
  id: true, name: true, enteredRate: true,
  taxableAmount: true, vatAmount: true,
  isInternal: true, isActive: true,
  createdAt: true, updatedAt: true,
};

const getAll = async ({ includeInactive = false } = {}) => {
  return prisma.rate.findMany({
    where: includeInactive ? {} : { isActive: true },
    select: SELECT,
    orderBy: [{ isInternal: "desc" }, { name: "asc" }],
  });
};

const getById = async (id) => {
  const rate = await prisma.rate.findUnique({ where: { id }, select: SELECT });
  if (!rate) throw new NotFoundError("Rate not found");
  return rate;
};

/**
 * VAT CALCULATION RULE:
 * enteredRate  = the base amount before tax
 * taxableAmount = same as enteredRate (full amount is taxable in Nepal for these goods)
 * vatAmount    = taxableAmount × 13%
 * totalRate    = enteredRate + vatAmount  (stored separately, computed for display)
 */
const create = async ({ name, enteredRate, isInternal, sheetId }) => {
  if (!name?.trim())
    throw new ValidationError("Product name is required");

  const entered = parseFloat(enteredRate);

  if (isNaN(entered) || entered < 0)
    throw new ValidationError(
      "Entered rate must be a non-negative number"
    );

  const taxable = entered;
  const vat = parseFloat((taxable * VAT_RATE).toFixed(2));

  return prisma.rate.create({
    data: {
      name: name.trim(),
      enteredRate: entered,
      taxableAmount: taxable,
      vatAmount: vat,
      isInternal: Boolean(isInternal),
      sheetId
    },
    select: SELECT,
  });
};

const update = async (id, { name, enteredRate, isInternal }) => {
  if (!(await prisma.rate.findUnique({ where: { id } }))) throw new NotFoundError("Rate not found");
  const data = {};
  if (name !== undefined)       data.name = name.trim();
  if (isInternal !== undefined) data.isInternal = Boolean(isInternal);
  if (enteredRate !== undefined) {
    const entered = parseFloat(enteredRate);
    if (isNaN(entered) || entered < 0) throw new ValidationError("Rate must be non-negative");
    data.enteredRate  = entered;
    data.taxableAmount = entered;
    data.vatAmount    = parseFloat((entered * VAT_RATE).toFixed(2));
  }
  return prisma.rate.update({ where: { id }, data, select: SELECT });
};

// Soft delete
const deactivate = async (id) => {
  const rate = await prisma.rate.findUnique({ where: { id } });
  if (!rate) throw new NotFoundError("Rate not found");
  if (!rate.isActive) throw new ValidationError("Rate is already inactive");
  await prisma.rate.update({ where: { id }, data: { isActive: false } });
  return { message: `Rate for "${rate.name}" deactivated` };
};

const reactivate = async (id) => {
  const rate = await prisma.rate.findUnique({ where: { id } });
  if (!rate) throw new NotFoundError("Rate not found");
  return prisma.rate.update({ where: { id }, data: { isActive: true }, select: SELECT });
};

module.exports = { getAll, getById, create, update, deactivate, reactivate };