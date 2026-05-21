const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const SELECT = {
  id: true, name: true, category: true, stock: true,
  reorderLevel: true, location: true, serialNo: true,
  supplier: true, buyingRate: true, sellingRate: true,
  remarks: true, createdAt: true, updatedAt: true,
};

const flag = (item) => ({
  ...item,
  isLowStock: item.reorderLevel !== null &&
    parseFloat(item.stock) <= parseFloat(item.reorderLevel),
});

const getAll = async () => {
  const items = await prisma.inventoryItem.findMany({ select: SELECT, orderBy: { name: "asc" } });
  return items.map(flag).sort((a, b) => (a.isLowStock === b.isLowStock ? 0 : a.isLowStock ? -1 : 1));
};

const getLowStock = async () => (await getAll()).filter((i) => i.isLowStock);

const getById = async (id) => {
  const item = await prisma.inventoryItem.findUnique({ where: { id }, select: SELECT });
  if (!item) throw new NotFoundError("Item not found");
  return flag(item);
};

const create = async (data) => {
  const stock = parseFloat(data.stock);
  if (isNaN(stock) || stock < 0) throw new ValidationError("Stock must be a non-negative number");
  const item = await prisma.inventoryItem.create({
    data: {
      name: data.name,
      category: data.category || null,
      stock,
      reorderLevel: data.reorderLevel !== "" && data.reorderLevel != null ? parseFloat(data.reorderLevel) : null,
      location: data.location || null,
      serialNo: data.serialNo || null,
      supplier: data.supplier || null,
      buyingRate: data.buyingRate !== "" && data.buyingRate != null ? parseFloat(data.buyingRate) : null,
      sellingRate: data.sellingRate !== "" && data.sellingRate != null ? parseFloat(data.sellingRate) : null,
      remarks: data.remarks || null,
    },
    select: SELECT,
  });
  return flag(item);
};

const update = async (id, data) => {
  if (!(await prisma.inventoryItem.findUnique({ where: { id } }))) throw new NotFoundError("Item not found");
  const allowed = ["name","category","stock","reorderLevel","location","serialNo","supplier","buyingRate","sellingRate","remarks"];
  const payload = {};
  for (const k of allowed) {
    if (data[k] !== undefined) payload[k] = data[k] === "" ? null : (["stock","reorderLevel","buyingRate","sellingRate"].includes(k) && data[k] != null ? parseFloat(data[k]) : data[k]);
  }
  if (payload.stock !== undefined && (isNaN(payload.stock) || payload.stock < 0))
    throw new ValidationError("Stock must be non-negative");
  const item = await prisma.inventoryItem.update({ where: { id }, data: payload, select: SELECT });
  return flag(item);
};

const adjustStock = async (id, adjustment) => {
  const item = await prisma.inventoryItem.findUnique({ where: { id }, select: SELECT });
  if (!item) throw new NotFoundError("Item not found");
  const adj = parseFloat(adjustment);
  if (isNaN(adj)) throw new ValidationError("Adjustment must be a number");
  const newStock = parseFloat(item.stock) + adj;
  if (newStock < 0) throw new ValidationError(`Stock cannot go below zero. Current: ${item.stock}`);
  const updated = await prisma.inventoryItem.update({ where: { id }, data: { stock: newStock }, select: SELECT });
  return flag(updated);
};

const remove = async (id) => {
  const item = await prisma.inventoryItem.findUnique({ where: { id } });
  if (!item) throw new NotFoundError("Item not found");
  await prisma.inventoryItem.delete({ where: { id } });
  return { message: `"${item.name}" removed from inventory` };
};

const getCategories = async () => {
  const rows = await prisma.inventoryItem.findMany({ select: { category: true }, where: { category: { not: null } }, distinct: ["category"], orderBy: { category: "asc" } });
  return rows.map((r) => r.category).filter(Boolean);
};

module.exports = { getAll, getLowStock, getById, create, update, adjustStock, remove, getCategories };