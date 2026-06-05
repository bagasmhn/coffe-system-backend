const router = require("express").Router();
const ctl = require("../controllers/transaksi.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth(["admin", "kasir"]), ctl.getAll);
router.post("/", auth(["kasir", "admin"]), ctl.create);
router.delete("/:id", auth(["admin"]), ctl.remove);

module.exports = router;
