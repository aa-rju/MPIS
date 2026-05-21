/**
 * plant_report.service.js
 * Daily operational diary of the plant.
 * Each entry captures what happened that day: maintenance windows, production
 * start/stop times, which component was worked on.
 * Admin reviews and checks entries.
 */
const prisma = require("../../lib/prisma");
const { NotFoundError, ValidationError } = require("../../lib/errors");

const SELECT = {
  id: true, date: true, description: true, remarks: true,
  componentName: true, componentDetails: true, componentSerialNo: true,
  maintenanceStart: true, maintenanceEnd: true,
  plantStartTime: true, plantStopTime: true,
  checkedByAdmin: true, createdAt: true,
};

const parseTime = (val) => val ? new Date(val) : null;

const getAll = async ({ from, to, unchecked } = {}) => {
  const where = {};
  if (from || to) {
    where.date = {};
    if (from) where.date.gte = new Date(from);
    if (to)   where.date.lte = new Date(to);
  }
  if (unchecked === "true") where.checkedByAdmin = false;
  return prisma.plantReport.findMany({ where, select: SELECT, orderBy: { date: "desc" } });
};

const getById = async (id) => {
  const r = await prisma.plantReport.findUnique({ where: { id }, select: SELECT });
  if (!r) throw new NotFoundError("Plant report not found");
  return r;
};

const create = async (data) => {
  if (!data.componentName?.trim()) throw new ValidationError("Component name is required");
  if (!data.date) throw new ValidationError("Date is required");
  return prisma.plantReport.create({
    data: {
      date:              new Date(data.date),
      description:       data.description?.trim()        || null,
      remarks:           data.remarks?.trim()             || null,
      componentName:     data.componentName.trim(),
      componentDetails:  data.componentDetails?.trim()   || null,
      componentSerialNo: data.componentSerialNo?.trim()  || null,
      maintenanceStart:  parseTime(data.maintenanceStart),
      maintenanceEnd:    parseTime(data.maintenanceEnd),
      plantStartTime:    parseTime(data.plantStartTime),
      plantStopTime:     parseTime(data.plantStopTime),
      checkedByAdmin:    false,
    },
    select: SELECT,
  });
};

const update = async (id, data) => {
  if (!(await prisma.plantReport.findUnique({ where: { id } }))) throw new NotFoundError("Report not found");
  const payload = {};
  const strFields = ["description","remarks","componentName","componentDetails","componentSerialNo"];
  strFields.forEach((k) => { if (data[k] !== undefined) payload[k] = data[k]?.trim() || null; });
  if (data.date) payload.date = new Date(data.date);
  const timeFields = ["maintenanceStart","maintenanceEnd","plantStartTime","plantStopTime"];
  timeFields.forEach((k) => { if (data[k] !== undefined) payload[k] = data[k] ? new Date(data[k]) : null; });
  return prisma.plantReport.update({ where: { id }, data: payload, select: SELECT });
};

// Admin marks a report as checked
const checkReport = async (id) => {
  if (!(await prisma.plantReport.findUnique({ where: { id } }))) throw new NotFoundError("Report not found");
  return prisma.plantReport.update({ where: { id }, data: { checkedByAdmin: true }, select: SELECT });
};

const remove = async (id) => {
  if (!(await prisma.plantReport.findUnique({ where: { id } }))) throw new NotFoundError("Report not found");
  await prisma.plantReport.delete({ where: { id } });
  return { message: "Report deleted" };
};

const getStats = async () => {
  const [total, unchecked] = await Promise.all([
    prisma.plantReport.count(),
    prisma.plantReport.count({ where: { checkedByAdmin: false } }),
  ]);
  return { total, unchecked, checked: total - unchecked };
};

module.exports = { getAll, getById, create, update, checkReport, remove, getStats };