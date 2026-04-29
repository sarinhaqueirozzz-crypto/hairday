import { useState, useEffect } from "react";
import api from "./services/api";
import Form from "./components/Form";
import Schedule from "./components/Schedule";
import "./global.css";

export default function App() {
  const [schedules, setSchedules] = useState([]);

  async function fetchSchedules() {
    const response = await api.get("/schedules");
    setSchedules(response.data);
  }

  useEffect(() => {
    fetchSchedules();
  }, []);

  return (
  <div className="container">
    <h1 className="logo">HairDay Rocketseat </h1>
    <h6>nao ficou igual, mas ta top</h6>

    <div className="layout">
      <Form onCreate={fetchSchedules} schedules={schedules} />
      <Schedule schedules={schedules} refresh={fetchSchedules} />
    </div>
  </div>
);
}

