const FALLBACK_MOVIES = [
  {
    id: 101,
    title: "Sample Action Movie",
    release_date: "2025-01-15",
    vote_average: 7.8,
    poster_path: null,
  },
  {
    id: 102,
    title: "Sample Drama Story",
    release_date: "2025-03-10",
    vote_average: 8.2,
    poster_path: null,
  },
];

export default async function handler(req, res) {
  const apiKey = "1e813dba6f77674d7e3604038542475c";
  const query = typeof req.query?.query === "string" ? req.query.query.trim() : "";

  const url =
    query !== ""
      ? `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}`
      : `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_origin_country=IN`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`TMDB failed (${response.status})`);
    }

    const data = await response.json();
    const results = Array.isArray(data.results) ? data.results : [];
    return res.status(200).json({ results, source: "tmdb" });
  } catch (err) {
    const filtered =
      query !== ""
        ? FALLBACK_MOVIES.filter((m) =>
            m.title.toLowerCase().includes(query.toLowerCase())
          )
        : FALLBACK_MOVIES;

    return res.status(200).json({
      results: filtered,
      source: "fallback",
      warning: "Live movie server slow tha, backup list dikhai ja rahi hai.",
    });
  } finally {
    clearTimeout(timeout);
  }
}
