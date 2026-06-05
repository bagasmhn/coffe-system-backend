const userService = require("../services/user.service");

module.exports = {
  getUsers: async (req, res) => {
    const users = await userService.getAllUsers();
    res.json(users);
  },

  register: async (req, res) => {
    const { name, email, password, role } = req.body;

    const user = await userService.createUser({
      name,
      email,
      password,
      role
    });

    res.json({ message: "User created", user });
  }
};
