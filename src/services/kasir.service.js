const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAll = async () => {
  return prisma.users.findMany({
    where: { role: "kasir" }
  });
};

exports.create = async (data) => {
  data.role = "kasir"; // paksa role kasir
  return prisma.users.create({ data });
};

exports.update = async (id, data) => {
  return prisma.users.update({
    where: { id },
    data
  });
};

exports.remove = async (id) => {
  return prisma.users.delete({
    where: { id },
  });
};
