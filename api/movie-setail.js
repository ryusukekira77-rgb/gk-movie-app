export default async function handler(req, res) {
  const apiKey = "1e813dba6f77674d7e3604038542475c";
  const id = typeof req.query?.id === "string" ? req.query.id.trim() : "";

  if (!id) {
    return res.status(400).json({ error: "Movie ID missing hai" });
  }

  const url = `https://api.themoviedb.org/3/movie/${encodeURIComponent(id)}?api_key=${apiKey}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`TMDB detail failed (${response.status})`);
    }

    const data = await response.json();
    return res.status(200).json({ movie: data, source: "tmdb" });
  } catch (err) {
    return res.status(200).json({
      source: "fallback",
      warning: "Live detail server slow tha, basic info dikhai ja rahi hai.",
      movie: {
        id,
        title: `Movie #${id}`,
        overview:
          "Abhi is network par live movie details load nahi ho pa rahi hain. Kripya thodi der baad dobara try karein.",
        release_date: "N/A",
        vote_average: null,
        runtime: null,
        genres: [],
        poster_path: null,
      },
    });
  } finally {
    clearTimeout(timeout);
  }
}
