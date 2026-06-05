const router = require("express").Router();
const ctl = require("../controllers/menu.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", ctl.getAll);
router.post("/", auth(["admin"]), ctl.create);
router.put("/:id", auth(["admin"]), ctl.update);
router.delete("/:id", auth(["admin"]), ctl.remove);

module.exports = router;
