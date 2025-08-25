export default async function handler(req, res) {
  const { id } = req.query;
  try {
    const r = await fetch(`https://dummyjson.com/posts/${id}`);
    const data = await r.json();
    if (!r.ok) return res.status(r.status).json(data);
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
