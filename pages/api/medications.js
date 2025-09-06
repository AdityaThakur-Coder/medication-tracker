let medications = [
  { id: 1, name: "Paracetamol", stock: 20 },
  { id: 2, name: "Vitamin C", stock: 5 },
];

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(medications);
  } else if (req.method === "POST") {
    const { name, stock } = req.body;
    const newMed = { id: Date.now(), name, stock: Number(stock) };
    medications.push(newMed);
    res.status(201).json(newMed);
  }
}
