const Ticket = require("../models/Ticket");
const History = require("../models/History");

const ticketPopulate = [
  { path: "client", select: "name email role" },
  { path: "assignedTo", select: "name email role" }
];

const createHistory = (ticket, user, action, comment = "") => History.create({ ticket, user, action, comment });

const getTicketFilter = (user) => {
  if (user.role === "cliente") return { client: user._id };
  if (user.role === "soporte") return { $or: [{ assignedTo: user._id }, { assignedTo: null }] };
  return {};
};

const listTickets = async (req, res) => {
  const tickets = await Ticket.find(getTicketFilter(req.user)).populate(ticketPopulate).sort({ createdAt: -1 });
  res.json(tickets);
};

const getTicket = async (req, res) => {
  const ticket = await Ticket.findOne({ _id: req.params.id, ...getTicketFilter(req.user) }).populate(ticketPopulate);
  if (!ticket) return res.status(404).json({ message: "Ticket no encontrado" });

  const history = await History.find({ ticket: ticket._id }).populate({ path: "user", select: "name email role" }).sort({ createdAt: 1 });
  res.json({ ticket, history });
};

const createTicket = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;
    const ticket = await Ticket.create({ title, description, category, priority, client: req.user._id });
    await createHistory(ticket._id, req.user._id, "Ticket creado", "El cliente registro la incidencia");
    const populated = await Ticket.findById(ticket._id).populate(ticketPopulate);
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) return res.status(404).json({ message: "Ticket no encontrado" });
    if (req.user.role === "cliente" && String(ticket.client) !== String(req.user._id)) return res.status(403).json({ message: "No tienes permisos para editar este ticket" });

    const allowed = req.user.role === "cliente" ? ["title", "description", "category", "priority"] : ["title", "description", "category", "priority", "status", "assignedTo"];
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) ticket[field] = req.body[field] || null;
    });

    await ticket.save();
    await createHistory(ticket._id, req.user._id, "Ticket actualizado", req.body.comment || "Se actualizaron los datos del ticket");
    const populated = await Ticket.findById(ticket._id).populate(ticketPopulate);
    res.json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteTicket = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) return res.status(404).json({ message: "Ticket no encontrado" });
  await History.deleteMany({ ticket: ticket._id });
  await ticket.deleteOne();
  res.json({ message: "Ticket eliminado" });
};

module.exports = { listTickets, getTicket, createTicket, updateTicket, deleteTicket };
