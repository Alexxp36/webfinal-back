const User = require("../models/User");

const listUsers = async (req, res) => {
  const filter = req.query.role ? { role: req.query.role } : {};
  const users = await User.find(filter).select("-password").sort({ createdAt: -1 });
  res.json(users);
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "El correo ya esta registrado" });

    const user = await User.create({ name, email, password, role });
    const clean = await User.findById(user._id).select("-password");
    res.status(201).json(clean);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { name, role, active } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { name, role, active }, { new: true, runValidators: true }).select("-password");
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
  await user.deleteOne();
  res.json({ message: "Usuario eliminado" });
};

module.exports = { listUsers, createUser, updateUser, deleteUser };
