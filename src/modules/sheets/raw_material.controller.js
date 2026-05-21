const svc = require("./raw_material.service");
const list    = async (req, res) => res.json(await svc.getAll(req.query));
const summary = async (req, res) => res.json(await svc.getSummary(req.query));
const getOne  = async (req, res) => res.json(await svc.getById(req.params.id));
const create  = async (req, res) => res.status(201).json(await svc.create(req.body));
const update  = async (req, res) => res.json(await svc.update(req.params.id, req.body));
const remove  = async (req, res) => res.json(await svc.remove(req.params.id));
module.exports = { list, summary, getOne, create, update, remove };