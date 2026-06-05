const router = require("express").Router();
const coffeeController = require("../controllers/coffee.controller");

router.get("/", coffeeController.getCoffee);
router.post("/", coffeeController.createCoffee);
router.put("/:id", coffeeController.updateCoffee);
router.delete("/:id", coffeeController.deleteCoffee);

module.exports = router;
