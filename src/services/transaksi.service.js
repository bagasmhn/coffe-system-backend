const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Ambil semua transaksi + relasi
exports.getAll = () => {
  return prisma.order_list.findMany({
    include: {
      order_detail: {
        include: {
          coffee: true
        }
      }
    }
  });
};

// Buat transaksi baru
exports.create = async (data) => {
  const { customer_name, order_type, order_date, items } = data;

  // Buat order utama
  const order = await prisma.order_list.create({
    data: {
      customer_name,
      order_type,
      order_date
    }
  });

  // Proses order detail
  for (const item of items) {
    const coffee = await prisma.coffee.findUnique({
      where: { id: item.coffee_id }
    });

    if (!coffee) continue;

    await prisma.order_detail.create({
      data: {
        order_id: order.id,
        coffee_id: item.coffee_id,
        quantity: item.quantity,
        price: coffee.price * item.quantity
      }
    });
  }

  return prisma.order_list.findUnique({
    where: { id: order.id },
    include: {
      order_detail: {
        include: { coffee: true }
      }
    }
  });
};

// Hapus transaksi (auto hapus detail)
exports.remove = async (id) => {
  await prisma.order_detail.deleteMany({
    where: { order_id: Number(id) }
  });

  return prisma.order_list.delete({
    where: { id: Number(id) }
  });
};
