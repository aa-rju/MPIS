const svc = require("./rate_table.service");
const list       = async (req, res) => res.json(await svc.getAll({ includeInactive: req.query.all === "true" }));
const getOne     = async (req, res) => res.json(await svc.getById(req.params.id));
const create = async (req, res) =>
  res.status(201).json(
    await svc.create({
      ...req.body,
      sheetId: req.params.sheetId
    })
  );
const update     = async (req, res) => res.json(await svc.update(req.params.id, req.body));
const deactivate = async (req, res) => res.json(await svc.deactivate(req.params.id));
const reactivate = async (req, res) => res.json(await svc.reactivate(req.params.id));
module.exports = { list, getOne, create, update, deactivate, reactivate };