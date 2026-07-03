const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    ticket: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true, trim: true },
    comment: { type: String, trim: true, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("History", historySchema);
