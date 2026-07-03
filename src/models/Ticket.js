const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "El titulo es obligatorio"], trim: true },
    description: { type: String, required: [true, "La descripcion es obligatoria"], trim: true },
    category: { type: String, enum: ["hardware", "software", "redes", "accesos", "otros"], default: "otros" },
    priority: { type: String, enum: ["baja", "media", "alta", "critica"], default: "media" },
    status: { type: String, enum: ["abierto", "asignado", "en_proceso", "resuelto", "cerrado"], default: "abierto" },
    client: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", ticketSchema);
