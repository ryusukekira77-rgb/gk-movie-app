import React, { useEffect, useState } from "react";
import "./NewMovie.css";
import { useNavigate } from "react-router-dom";

const API_KEY = "1e813dba6f77674d7e3604038542475c";

function NewMovie() {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    async function loadMovies() {
      try {
        setError("");
        const query = search.trim();
        const url = query
          ? `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
          : `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_origin_country=IN`;

        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.status_message || "API error");
        }

        setMovies(data.results || []);
      } catch (err) {
        if (err.name === "AbortError") {
          setError("Network slow hai, dobara try karein.");
        } else {
          setError(err.message);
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
          Gulshan<span>F11x</span>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search movie..."
        />
      </nav>

      {error && <h2>Error: {error}</h2>}

      {loading ? (
        <h2>Loading Movie...</h2>
      ) : (
        <div className="movie-container">
          {movies.map((movie) => {
            const fallback = `https://placehold.co/500x750?text=${encodeURIComponent(movie.title || "Movie")}`;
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
                  alt={movie.title}
                  onError={(e) => {
                    e.currentTarget.src = fallback;
                  }}
                />
                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <p>
                    <span>{movie.release_date}</span>
                    <span className="rating">
                      ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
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