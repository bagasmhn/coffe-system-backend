const orderService = require("../services/order.service");

module.exports = {
  getOrders: async (req, res) => {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  },

  createOrder: async (req, res) => {
    const data = req.body;
    const newOrder = await orderService.createOrder(data);
    res.json({ message: "Order created", newOrder });
  }
};
