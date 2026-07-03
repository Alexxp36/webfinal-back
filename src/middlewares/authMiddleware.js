const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) return res.status(401).json({ message: "Token no enviado" });

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user || !user.active) return res.status(401).json({ message: "Usuario no autorizado" });

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalido" });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) return res.status(403).json({ message: "No tienes permisos para esta accion" });
  next();
};

module.exports = { protect, authorize };
