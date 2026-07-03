require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");
const Ticket = require("./models/Ticket");
const History = require("./models/History");

const seed = async () => {
  await connectDB();
  await History.deleteMany();
  await Ticket.deleteMany();
  await User.deleteMany();

  const admin = await User.create({ name: "Administrador Demo", email: "admin@helpdesk.com", password: "123456", role: "administrador" });
  const soporte = await User.create({ name: "Soporte Demo", email: "soporte@helpdesk.com", password: "123456", role: "soporte" });
  const cliente = await User.create({ name: "Cliente Demo", email: "cliente@helpdesk.com", password: "123456", role: "cliente" });

  const ticket = await Ticket.create({
    title: "No puedo acceder al correo corporativo",
    description: "El sistema indica credenciales invalidas desde esta manana.",
    category: "accesos",
    priority: "alta",
    status: "asignado",
    client: cliente._id,
    assignedTo: soporte._id
  });

  await History.create({ ticket: ticket._id, user: admin._id, action: "Ticket asignado", comment: "Se asigno el caso al area de soporte." });
  console.log("Datos demo creados");
  process.exit(0);
};

seed();
