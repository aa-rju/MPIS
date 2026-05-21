// src/modules/permissions/permissions.controller.js

const {
  grantPermission,
  revokePermission,
  getPermissionsForSheet,
  getPermissionsForUser,
  syncPermissions,
} = require("./permissions.service");

const grantHandler = async (req, res) => {
  const result = await grantPermission(req.body);
  res.status(201).json(result);
};

const revokeHandler = async (req, res) => {
  const result = await revokePermission(req.body);
  res.json(result);
};

const getBySheetHandler = async (req, res) => {
  const result = await getPermissionsForSheet(req.params.sheetId);
  res.json(result);
};

const getByUserHandler = async (req, res) => {
  const result = await getPermissionsForUser(req.params.userId);
  res.json(result);
};

const syncHandler = async (req, res) => {
  const result = await syncPermissions(req.body);
  res.json(result);
};

module.exports = {
  grantHandler,
  revokeHandler,
  getBySheetHandler,
  getByUserHandler,
  syncHandler,
};