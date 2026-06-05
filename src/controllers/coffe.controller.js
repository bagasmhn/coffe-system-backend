const coffeeService = require("../services/coffee.service");

module.exports = {
  getCoffee: async (req, res) => {
    const coffee = await coffeeService.getAllCoffee();
    res.json(coffee);
  },

  createCoffee: async (req, res) => {
    const data = req.body;
    const newCoffee = await coffeeService.createCoffee(data);
    res.json({ message: "Coffee added", newCoffee });
  },

  updateCoffee: async (req, res) => {
    const data = req.body;
    const updated = await coffeeService.updateCoffee(req.params.id, data);
    res.json(updated);
  },

  deleteCoffee: async (req, res) => {
    await coffeeService.deleteCoffee(req.params.id);
    res.json({ message: "Deleted" });
  }
};
