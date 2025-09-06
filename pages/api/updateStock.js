import medications from "./medications";

export default function handler(req, res) {
  if (req.method === "POST") {
    const { id, stock } = req.body;
    const med = medications.find(m => m.id === id);
    if (med) {
      med.stock = Number(stock);
      res.status(200).json(med);
    } else {
      res.status(404).json({ error: "Medication not found" });
    }
  }
}
