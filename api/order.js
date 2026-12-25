// Base phase 2 (fonction Vercel) : valide la commande. Paiement à brancher quand l'agrégateur sera choisi.
module.exports = (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const { nom, tel, items } = req.body || {};
  if (!nom || !tel || !Array.isArray(items) || !items.length) return res.status(400).json({ error: 'Commande incomplète' });
  res.status(501).json({ error: 'Paiement pas encore activé' });
};
