import { useState } from "react";
import api from "../../services/api";
import "./styles.css";

export default function Form({ onCreate, schedules = [] }) {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [error, setError] = useState("");

  function isHourBusy(h) {
    if (!date) return false;

    return schedules.some(
      (item) => item.date === date && item.hour === h
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name || !date || !hour) {
      setError("Preencha todos os campos");
      return;
    }

    try {
      await api.post("/schedules", { name, date, hour });
      onCreate && onCreate();

      setName("");
      setDate("");
      setHour("");
    } catch {
      setError("Erro ao agendar");
    }
  }

  const hours = [
    "09:00","10:00","11:00","12:00",
    "13:00","14:00","15:00","16:00",
    "17:00","18:00","19:00","20:00"
  ];
function renderButton(h) {
  return (
    <button
      type="button"
      key={h}
      disabled={isHourBusy(h)}
      className={`${hour === h ? "active" : ""} ${
        isHourBusy(h) ? "disabled" : ""
      }`}
      onClick={() => setHour(h)}
    >
      {h}
    </button>
  );
}
  return (
  <form className="form" onSubmit={handleSubmit}>
    <h2>Agende um atendimento</h2>
    <p className="subtitle">
      Selecione data, horário e informe o nome do cliente
    </p>

    <label>Data</label>
    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />

    <label>Horários</label>

    <span>Manhã</span>
    <div className="hours">
      {["09:00","10:00","11:00","12:00"].map(renderButton)}
    </div>

    <span>Tarde</span>
    <div className="hours">
      {["13:00","14:00","15:00","16:00","17:00"].map(renderButton)}
    </div>

    <span>Noite</span>
    <div className="hours">
      {["18:00","19:00","20:00","21:00"].map(renderButton)}
    </div>

    <label>Cliente</label>
    <input
      placeholder="Nome do cliente"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    <button type="submit">AGENDAR</button>
  </form>
);
}