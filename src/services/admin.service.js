const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAll = async () => {
  return await prisma.users.findMany({
    where: { role: "admin" }
  });
};

exports.getById = async (id) => {
  return await prisma.users.findUnique({
    where: { id }
  });
};

exports.create = async (data) => {
  data.role = "admin"; // otomatis admin
  return await prisma.users.create({
    data
  });
};

exports.update = async (id, data) => {
  return await prisma.users.update({
    where: { id },
    data
  });
};

exports.remove = async (id) => {
  return await prisma.users.delete({
    where: { id }
  });
};
