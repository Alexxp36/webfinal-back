const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || "*", credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ name: "HelpDesk API", status: "online", endpoints: ["/api/auth", "/api/users", "/api/tickets"] });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tickets", ticketRoutes);

app.use((req, res) => res.status(404).json({ message: "Ruta no encontrada" }));

module.exports = app;
