export default async function handler(req, res) {
  const uid = String((req.query && req.query.uid) || "").replace(/\D/g, "");
  if (!/^\d{5,15}$/.test(uid)) {
    return res.status(400).json({ ok: false, error: "invalid_uid" });
  }

  const apiKey =
    process.env.RAPIDAPI_KEY ||
    "c941a4b37dmshfdf31b3a8063b43p1c8617jsn7d91e0aedd1e";

  try {
    const upstream = await fetch(
      `https://id-game-checker.p.rapidapi.com/ff-global/${encodeURIComponent(uid)}`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-host": "id-game-checker.p.rapidapi.com",
          "x-rapidapi-key": apiKey,
        },
      }
    );

    const payload = await upstream.json().catch(() => null);
    if (!upstream.ok || !payload || payload.error || !payload.data || !payload.data.username) {
      return res.status(404).json({ ok: false, error: "not_found" });
    }

    return res.status(200).json({
      ok: true,
      accountId: String(payload.data.id || uid),
      nickname: String(payload.data.username),
      level: payload.data.level ? String(payload.data.level) : "1",
      region: payload.data.region ? String(payload.data.region) : "BR",
      likes: payload.data.likes ? String(payload.data.likes) : "N/A",
    });
  } catch (err) {
    return res.status(502).json({ ok: false, error: "upstream_error" });
  }
}
