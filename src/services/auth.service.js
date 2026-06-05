const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.register = async (data) => {
  data.password = await bcrypt.hash(data.password, 10);
  return prisma.users.create({ data });
};

exports.login = async (email, password) => {
  const user = await prisma.users.findUnique({ where: { email } });
  if (!user) return null;

  const match = await bcrypt.compare(password, user.password);
  if (!match) return null;

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "secretkey",
    { expiresIn: "1d" }
  );

  return { user, token };
};
