const prisma = require("../utils/prisma");

module.exports = {
  getAllUsers: () => {
    return prisma.users.findMany();
  },

  getUserByEmail: (email) => {
    return prisma.users.findUnique({
      where: { email }
    });
  },

  createUser: (data) => {
    return prisma.users.create({
      data
    });
  }
};
