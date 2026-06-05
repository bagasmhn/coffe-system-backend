const menuService = require("../services/menu.service");

exports.getAll = async (req, res) => {
  res.json(await menuService.getAll());
};

exports.create = async (req, res) => {
  res.json(await menuService.create(req.body));
};

exports.update = async (req, res) => {
  res.json(await menuService.update(Number(req.params.id), req.body));
};

exports.remove = async (req, res) => {
  res.json(await menuService.remove(Number(req.params.id)));
};
