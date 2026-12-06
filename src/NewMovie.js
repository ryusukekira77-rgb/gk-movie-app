import React, { useEffect, useState } from "react";
import "./NewMovie.css";
import { useNavigate } from "react-router-dom";

function NewMovie() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    async function loadMovies() {
      setLoading(true);
      setError("");
      setNotice("");

      const query = search.trim();
      const url =
        query !== ""
          ? `/api/movies?query=${encodeURIComponent(query)}`
          : `/api/movies`;

      try {
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.status_message || "API error");
        }

        setMovies(Array.isArray(data.results) ? data.results : []);
        if (data.source === "fallback" && data.warning) {
          setNotice(data.warning);
        }
      } catch (err) {
        if (err.name === "AbortError") {
          setError("Network slow hai, dobara try karein.");
        } else {
          setError(err?.message || "Kuch galat ho gaya");
        }
      } finally {
        clearTimeout(timeout);
        setLoading(false);
      }
    }

    const timer = setTimeout(loadMovies, 250);

    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  return (
    <div>
      <nav className="navbar">
        <div className="logo">
          Gulshan<span>Flix</span>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movie..."
        />
      </nav>

      {notice && <p style={{ padding: "8px 16px" }}>{notice}</p>}

      {loading ? (
        <h2>Loading Movie...</h2>
      ) : error ? (
        <h2>Error: {error}</h2>
      ) : (
        <div className="movie-container">
          {movies.map((movie) => {
            const fallback = `https://placehold.co/500x750?text=${encodeURIComponent(
              movie.title || "Movie"
            )}`;
            const poster = movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : fallback;

            return (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => navigate(`/movie/${movie.id}`)}
              >
                <img
                  src={poster}
                  alt={movie.title || "Movie poster"}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallback;
                  }}
                />
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>
                    <span>{movie.release_date}</span>
                    <span className="rating">
                      ★{" "}
                      {typeof movie.vote_average === "number"
                        ? movie.vote_average.toFixed(1)
                        : "N/A"}
                    </span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NewMovie;
