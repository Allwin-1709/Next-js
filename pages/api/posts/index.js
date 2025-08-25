export default async function handler(req, res) {
  const { limit = 10, skip = 0 } = req.query;
  try {
    const r = await fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${skip}`);
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
