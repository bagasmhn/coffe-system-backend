const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getAll = () => prisma.coffee.findMany();

exports.create = (data) => prisma.coffee.create({ data });

exports.update = (id, data) =>
  prisma.coffee.update({
    where: { id: Number(id) },
    data,
  });

exports.remove = (id) =>
  prisma.coffee.delete({
    where: { id: Number(id) },
  });
