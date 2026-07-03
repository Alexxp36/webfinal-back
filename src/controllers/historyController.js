const History = require("../models/History");
const Ticket = require("../models/Ticket");

const addHistory = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.ticketId);
    if (!ticket) return res.status(404).json({ message: "Ticket no encontrado" });

    const isOwner = String(ticket.client) === String(req.user._id);
    if (req.user.role === "cliente" && !isOwner) return res.status(403).json({ message: "No tienes permisos para comentar este ticket" });

    const history = await History.create({
      ticket: ticket._id,
      user: req.user._id,
      action: req.body.action || "Comentario agregado",
      comment: req.body.comment
    });

    const populated = await history.populate({ path: "user", select: "name email role" });
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { addHistory };
