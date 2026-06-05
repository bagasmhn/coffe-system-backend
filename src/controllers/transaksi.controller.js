const service = require("../services/transaksi.service");

exports.getAll = async (req, res) => {
  res.json(await service.getAll());
};

exports.create = async (req, res) => {
  res.json(await service.create(req.body));
};

exports.remove = async (req, res) => {
  res.json(await service.remove(Number(req.params.id)));
};
