const {
  getAllSheets,
  getSheetById,
  createSheet,
  updateSheet,
  deleteSheet,
  getSheetsForUser,
} = require("./sheets.service");

const listSheets = async (req, res) => {
  // Admins see all sheets. Others see only their accessible sheets.
  if (req.user.role === "ADMIN") {
    const sheets = await getAllSheets();
    return res.json(sheets);
  }
  const sheets = await getSheetsForUser(req.user.id);
  res.json(sheets);
};

const getSheet = async (req, res) => {
  const sheet = await getSheetById(req.params.id);
  res.json(sheet);
};

const createSheetHandler = async (req, res) => {
  const sheet = await createSheet(req.body);
  res.status(201).json(sheet);
};

const updateSheetHandler = async (req, res) => {
  const sheet = await updateSheet(req.params.id, req.body);
  res.json(sheet);
};

const deleteSheetHandler = async (req, res) => {
  const result = await deleteSheet(req.params.id);
  res.json(result);
};

module.exports = {
  listSheets,
  getSheet,
  createSheetHandler,
  updateSheetHandler,
  deleteSheetHandler,
};