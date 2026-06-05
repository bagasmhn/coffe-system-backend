const service = require("../services/kasir.service");

// GET all kasir
exports.getAll = async (req, res) => {
  try {
    const data = await service.getAll();
    res.json(data);
  } catch (err) {
    console.error("Error getAll:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// CREATE kasir
exports.create = async (req, res) => {
  try {
    const data = await service.create(req.body);
    res.json({
      message: "Kasir berhasil ditambahkan",
      data: data,
    });
  } catch (err) {
    console.error("Error create:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// UPDATE kasir
exports.update = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = await service.update(id, req.body);

    res.json({
      message: "Kasir berhasil diupdate",
      data: data,
    });
  } catch (err) {
    console.error("Error update:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

// DELETE kasir
exports.remove = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const data = await service.remove(id);

    res.json({
      message: "Kasir berhasil dihapus",
      data: data,
    });
  } catch (err) {
    console.error("Error remove:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};
