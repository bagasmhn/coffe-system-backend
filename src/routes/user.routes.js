const router = require("express").Router();
const userController = require("../controllers/user.controller");

router.get("/", userController.getUsers);
router.post("/register", userController.register);

module.exports = router;
