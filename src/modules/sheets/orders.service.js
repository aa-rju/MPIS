/**
 * orders.service.js
 * Customer purchase orders for plant products.
 * Status: PENDING (no receivedAt) → DELIVERED (receivedAt set)
 */
const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const SELECT = {
  id: true, productName: true, productCode: true, size: true,
  quantity: true, details: true, usedFor: true, orderedBy: true,
  orderPlacedAt: true, receivedAt: true, remarks: true, comments: true, createdAt: true,
};

const getAll = async ({ status } = {}) => {
  const where = {};
  if (status === "PENDING")   where.receivedAt = null;
  if (status === "DELIVERED") where.receivedAt = { not: null };
  return prisma.order.findMany({ where, select: SELECT, orderBy: { orderPlacedAt: "desc" } });
};

const getById = async (id) => {
  const o = await prisma.order.findUnique({ where: { id }, select: SELECT });
  if (!o) throw new NotFoundError("Order not found");
  return o;
};

const create = async (data) => {
  if (!data.productName?.trim()) throw new ValidationError("Product name is required");
  if (!data.orderedBy?.trim())   throw new ValidationError("Ordered by is required");
  const qty = parseFloat(data.quantity);
  if (isNaN(qty) || qty <= 0) throw new ValidationError("Quantity must be positive");
  return prisma.order.create({
    data: {
      productName:   data.productName.trim(),
      productCode:   data.productCode?.trim() || null,
      size:          data.size?.trim() || null,
      quantity:      qty,
      details:       data.details?.trim() || null,
      usedFor:       data.usedFor?.trim() || null,
      orderedBy:     data.orderedBy.trim(),
      orderPlacedAt: data.orderPlacedAt ? new Date(data.orderPlacedAt) : new Date(),
      receivedAt:    data.receivedAt ? new Date(data.receivedAt) : null,
      remarks:       data.remarks?.trim() || null,
      comments:      data.comments?.trim() || null,
    },
    select: SELECT,
  });
};

const update = async (id, data) => {
  if (!(await prisma.order.findUnique({ where: { id } }))) throw new NotFoundError("Order not found");
  const payload = {};
  const strFields = ["productName","productCode","size","details","usedFor","orderedBy","remarks","comments"];
  strFields.forEach((k) => { if (data[k] !== undefined) payload[k] = data[k]?.trim() || null; });
  if (data.quantity !== undefined) {
    const qty = parseFloat(data.quantity);
    if (isNaN(qty) || qty <= 0) throw new ValidationError("Quantity must be positive");
    payload.quantity = qty;
  }
  if (data.orderPlacedAt !== undefined) payload.orderPlacedAt = new Date(data.orderPlacedAt);
  if (data.receivedAt !== undefined)    payload.receivedAt    = data.receivedAt ? new Date(data.receivedAt) : null;
  return prisma.order.update({ where: { id }, data: payload, select: SELECT });
};

// Mark as delivered — sets receivedAt to now
const markDelivered = async (id) => {
  const o = await prisma.order.findUnique({ where: { id } });
  if (!o) throw new NotFoundError("Order not found");
  if (o.receivedAt) throw new ValidationError("Order already marked as delivered");
  return prisma.order.update({ where: { id }, data: { receivedAt: new Date() }, select: SELECT });
};

const remove = async (id) => {
  if (!(await prisma.order.findUnique({ where: { id } }))) throw new NotFoundError("Order not found");
  await prisma.order.delete({ where: { id } });
  return { message: "Order deleted" };
};

const getStats = async () => {
  const [total, pending, delivered] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { receivedAt: null } }),
    prisma.order.count({ where: { receivedAt: { not: null } } }),
  ]);
  return { total, pending, delivered };
};

module.exports = { getAll, getById, create, update, markDelivered, remove, getStats };