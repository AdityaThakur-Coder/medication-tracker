export default function MedicationList({ medications, setMedications }) {
  const updateStock = async (id, stock) => {
    const res = await fetch("/api/updateStock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, stock }),
    });
    const updated = await res.json();
    setMedications((prev) =>
      prev.map((m) => (m.id === updated.id ? updated : m))
    );
  };

  return (
    <ul className="med-list">
      {medications.map((med) => (
        <li key={med.id}>
          {med.name} - Stock: {med.stock}
          <button onClick={() => updateStock(med.id, med.stock - 1)}>
            ➖ Take One
          </button>
        </li>
      ))}
    </ul>
  );
}
