const svc = require("./maintenance.service");
const list          = async (req, res) => res.json(await svc.getAll(req.query));
const costByAsset   = async (req, res) => res.json(await svc.getCostByAsset());
const getOne        = async (req, res) => res.json(await svc.getById(req.params.id));
const create        = async (req, res) => res.status(201).json(await svc.create(req.body));
const update        = async (req, res) => res.json(await svc.update(req.params.id, req.body));
const verify        = async (req, res) => res.json(await svc.verify(req.params.id));
const remove        = async (req, res) => res.json(await svc.remove(req.params.id));
module.exports = { list, costByAsset, getOne, create, update, verify, remove };