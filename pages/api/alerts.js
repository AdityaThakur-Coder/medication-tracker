import medications from "./medications";

export default function handler(req, res) {
  const alerts = medications
    .filter(med => med.stock < 10)
    .map(med => `${med.name} stock is low (${med.stock} left)`);

  res.status(200).json(alerts);
}
