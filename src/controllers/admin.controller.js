const service = require("../services/admin.service");

exports.getAll = async (req, res) => {
  res.json(await service.getAll());
};

exports.getById = async (req, res) => {
  res.json(await service.getById(Number(req.params.id)));
};

exports.create = async (req, res) => {
  res.json(await service.create(req.body));
};

exports.update = async (req, res) => {
  res.json(await service.update(Number(req.params.id), req.body));
};

exports.remove = async (req, res) => {
  res.json(await service.remove(Number(req.params.id)));
};
