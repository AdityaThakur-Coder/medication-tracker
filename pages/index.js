import { useEffect, useState } from "react";
import MedicationForm from "../components/MedicationForm";
import MedicationList from "../components/MedicationList";

export default function Home() {
  const [medications, setMedications] = useState([]);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("/api/medications")
      .then(res => res.json())
      .then(data => setMedications(data));

    fetch("/api/alerts")
      .then(res => res.json())
      .then(data => setAlerts(data));
  }, []);

  return (
    <div>
      <h2>💊 Medication Tracker</h2>
      <MedicationForm setMedications={setMedications} />
      <MedicationList medications={medications} setMedications={setMedications} />

      <h3>⚠️ Stock Alerts</h3>
      <ul>
        {alerts.length === 0 ? (
          <p>✅ No low stock alerts</p>
        ) : (
          alerts.map((alert, idx) => <li key={idx}>{alert}</li>)
        )}
      </ul>
    </div>
  );
}
