const svc = require("./inventory.service");

const list       = async (req, res) => res.json(await svc.getAll());
const lowStock   = async (req, res) => res.json(await svc.getLowStock());
const getOne     = async (req, res) => res.json(await svc.getById(req.params.id));
const create     = async (req, res) => res.status(201).json(await svc.create(req.body));
const update     = async (req, res) => res.json(await svc.update(req.params.id, req.body));
const adjust     = async (req, res) => res.json(await svc.adjustStock(req.params.id, req.body.adjustment));
const remove     = async (req, res) => res.json(await svc.remove(req.params.id));
const categories = async (req, res) => res.json(await svc.getCategories());

module.exports = { list, lowStock, getOne, create, update, adjust, remove, categories };