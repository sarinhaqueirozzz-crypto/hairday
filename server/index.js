const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let appointments = [];

app.get("/appointments", (req, res) => {
  res.json(appointments);
});

app.post("/appointments", (req, res) => {
  const { name, date, time } = req.body;

  const exists = appointments.find(
    a => a.date === date && a.time === time
  );

  if (exists) {
    return res.status(400).json({ error: "Horário já agendado" });
  }

  const newAppointment = { id: Date.now(), name, date, time };
  appointments.push(newAppointment);

  res.status(201).json(newAppointment);
});

app.delete("/appointments/:id", (req, res) => {
  const { id } = req.params;
  appointments = appointments.filter(a => a.id != id);
  res.status(204).send();
});

app.listen(3333, () => console.log("Servidor rodando na porta 3333"));