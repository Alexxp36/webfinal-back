const express = require("express");
const { listTickets, getTicket, createTicket, updateTicket, deleteTicket } = require("../controllers/ticketController");
const { addHistory } = require("../controllers/historyController");
const { protect, authorize } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/", protect, listTickets);
router.post("/", protect, createTicket);
router.get("/:id", protect, getTicket);
router.patch("/:id", protect, updateTicket);
router.delete("/:id", protect, authorize("administrador"), deleteTicket);
router.post("/:ticketId/history", protect, addHistory);

module.exports = router;
