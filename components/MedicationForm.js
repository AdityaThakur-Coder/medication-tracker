import { useState } from "react";

export default function MedicationForm({ setMedications }) {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/medications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, stock }),
    });
    const newMed = await res.json();
    setMedications((prev) => [...prev, newMed]);
    setName("");
    setStock("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        placeholder="Medicine name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Stock"
        value={stock}
        onChange={(e) => setStock(e.target.value)}
        required
      />
      <button type="submit">➕ Add</button>
    </form>
  );
}
