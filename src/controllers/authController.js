const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "8h" });
const userResponse = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role });

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "El correo ya esta registrado" });

    const selectedRole = req.user?.role === "administrador" && role ? role : "cliente";
    const user = await User.create({ name, email, password, role: selectedRole });
    res.status(201).json({ token: signToken(user), user: userResponse(user) });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ message: "Credenciales incorrectas" });
    if (!user.active) return res.status(403).json({ message: "Usuario inactivo" });

    res.json({ token: signToken(user), user: userResponse(user) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const me = async (req, res) => res.json({ user: userResponse(req.user) });

module.exports = { register, login, me };
