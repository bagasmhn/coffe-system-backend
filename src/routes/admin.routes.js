const express = require("express");
const router = express.Router();

const adminController = require("../controllers/admin.controller");
const auth = require("../middlewares/auth.middleware");

// GET ALL ADMIN
router.get("/", auth(["admin"]), adminController.getAll);

// GET ADMIN BY ID
router.get("/:id", auth(["admin"]), adminController.getById);

// CREATE ADMIN
router.post("/", auth(["admin"]), adminController.create);

// UPDATE ADMIN
router.put("/:id", auth(["admin"]), adminController.update);

// DELETE ADMIN
router.delete("/:id", auth(["admin"]), adminController.remove);

module.exports = router;
