import api from "../../services/api";
import "./styles.css";
import { Sun, Sunset, Moon } from "lucide-react";

export default function Schedule({ schedules = [], refresh }) {
  async function handleDelete(id) {
    await api.delete(`/schedules/${id}`);
    refresh && refresh();
  }

  function groupByPeriod() {
    const morning = [];
    const afternoon = [];
    const night = [];

    schedules.forEach((item) => {
      if (!item.hour) return;

      const hour = Number(item.hour.split(":")[0]);

      if (hour < 12) morning.push(item);
      else if (hour < 18) afternoon.push(item);
      else night.push(item);
    });

    return { morning, afternoon, night };
  }

  const { morning, afternoon, night } = groupByPeriod();

  return (
    <div className="schedule">
      <h2>Agendamentos</h2>

      <Section title="Manhã" data={morning} onDelete={handleDelete} />
      <Section title="Tarde" data={afternoon} onDelete={handleDelete} />
      <Section title="Noite" data={night} onDelete={handleDelete} />
    </div>
  );
}

function Section({ title, data = [], onDelete }) {
  return (
    <div className="section">
      <h3>{title}</h3>

      <ul>
        {data.length === 0 && <li>Nenhum horário</li>}

        {data.map((item) => (
          <li key={item.id}>
            <span>
              {item.hour} - {item.name}
            </span>

            <button onClick={() => onDelete(item.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}