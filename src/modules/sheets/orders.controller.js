const svc = require("./orders.service");
const list          = async (req, res) => res.json(await svc.getAll(req.query));
const stats         = async (req, res) => res.json(await svc.getStats());
const getOne        = async (req, res) => res.json(await svc.getById(req.params.id));
const create        = async (req, res) => res.status(201).json(await svc.create(req.body));
const update        = async (req, res) => res.json(await svc.update(req.params.id, req.body));
const markDelivered = async (req, res) => res.json(await svc.markDelivered(req.params.id));
const remove        = async (req, res) => res.json(await svc.remove(req.params.id));
module.exports = { list, stats, getOne, create, update, markDelivered, remove };