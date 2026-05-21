const router = require("express").Router();
const authenticate = require("../../middlewares/authenticate");
const canAccess   = require("../../middlewares/canAccess");
const c = require("./inventory.controller");

router.use(authenticate);

router.get("/:sheetId/categories",       canAccess("READ"),   c.categories);
router.get("/:sheetId/low-stock",        canAccess("READ"),   c.lowStock);
router.get("/:sheetId",                  canAccess("READ"),   c.list);
router.get("/:sheetId/:id",              canAccess("READ"),   c.getOne);
router.post("/:sheetId",                 canAccess("INPUT"),  c.create);
router.patch("/:sheetId/:id",            canAccess("EDIT"),   c.update);
router.patch("/:sheetId/:id/adjust",     canAccess("EDIT"),   c.adjust);
router.delete("/:sheetId/:id",           canAccess("DELETE"), c.remove);

module.exports = router;