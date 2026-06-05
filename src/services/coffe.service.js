const prisma = require("../utils/prisma");

module.exports = {
  getAllCoffee: () => {
    return prisma.coffee.findMany();
  },

  createCoffee: (data) => {
    return prisma.coffee.create({
      data
    });
  },

  updateCoffee: (id, data) => {
    return prisma.coffee.update({
      where: { id: Number(id) },
      data
    });
  },

  deleteCoffee: (id) => {
    return prisma.coffee.delete({
      where: { id: Number(id) }
    });
  }
};
