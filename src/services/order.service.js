const prisma = require("../utils/prisma");

module.exports = {
  createOrder: (data) => {
    return prisma.order_list.create({
      data: {
        customer_name: data.customer_name,
        order_type: data.order_type,
        order_date: data.order_date,
        order_detail: {
          create: data.order_detail
        }
      },
      include: { order_detail: true }
    });
  },

  getAllOrders: () => {
    return prisma.order_list.findMany({
      include: { order_detail: true }
    });
  }
};
