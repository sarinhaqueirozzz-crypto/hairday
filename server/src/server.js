const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/appointments", (req, res) => {
  return res.json([
    { id: 1, date: "2026-05-01", time: "10:00" },
    { id: 2, date: "2026-05-01", time: "11:00" }
  ]);
});

app.listen(3333, () => {
  console.log("🔥 Server running on http://localhost:3333");
});