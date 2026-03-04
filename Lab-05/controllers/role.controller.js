const { dataRole, dataUser } = require("../data/data2");

// GET all roles
exports.getAllRoles = (req, res) => {
  res.json(dataRole);
};

// GET role by id
exports.getRoleById = (req, res) => {
  const role = dataRole.find(r => r.id === req.params.id);
  if (!role) return res.status(404).json({ message: "Role not found" });
  res.json(role);
};

// CREATE role
exports.createRole = (req, res) => {
  const newRole = {
    ...req.body,
    creationAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  dataRole.push(newRole);
  res.status(201).json(newRole);
};

// UPDATE role
exports.updateRole = (req, res) => {
  const index = dataRole.findIndex(r => r.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Role not found" });

  dataRole[index] = {
    ...dataRole[index],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  res.json(dataRole[index]);
};

// DELETE role
exports.deleteRole = (req, res) => {
  const index = dataRole.findIndex(r => r.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Role not found" });

  const deleted = dataRole.splice(index, 1);
  res.json(deleted);
};

// GET users in role
exports.getUsersByRole = (req, res) => {
  const roleId = req.params.id;

  const users = dataUser.filter(u => u.role.id === roleId);

  res.json(users);
};