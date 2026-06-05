const authService = require("../services/auth.service");

exports.register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    res.json({ message: "Register success", user });
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.login = async (req, res) => {
  try {
    const data = await authService.login(req.body.email, req.body.password);
    if (!data) return res.status(400).json({ message: "Invalid credentials" });

    res.json(data);
  } catch (err) {
    res.status(500).json(err);
  }
};
