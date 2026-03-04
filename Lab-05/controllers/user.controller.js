const { dataUser } = require("../data/data2");

// GET all users
exports.getAllUsers = (req, res) => {
  res.json(dataUser);
};

// GET user by username
exports.getUserByUsername = (req, res) => {
  const user = dataUser.find(u => u.username === req.params.username);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// CREATE user
exports.createUser = (req, res) => {
  const newUser = {
    ...req.body,
    creationAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  dataUser.push(newUser);
  res.status(201).json(newUser);
};

// UPDATE user
exports.updateUser = (req, res) => {
  const index = dataUser.findIndex(u => u.username === req.params.username);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  dataUser[index] = {
    ...dataUser[index],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  res.json(dataUser[index]);
};

// DELETE user
exports.deleteUser = (req, res) => {
  const index = dataUser.findIndex(u => u.username === req.params.username);
  if (index === -1) return res.status(404).json({ message: "User not found" });

  const deleted = dataUser.splice(index, 1);
  res.json(deleted);
};