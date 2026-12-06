import React, { useEffect, useState } from "react";
import "./NewMovieDetail.css";
import { useNavigate, useParams } from "react-router-dom";

function NewMovieDetail() {
  const [movie, setMovie] = useState(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    async function fetchData() {
      setLoading(true);
      setErr("");

      try {
        const response = await fetch(
          `/api/movie-detail?id=${encodeURIComponent(id || "")}`,
          { signal: controller.signal }
        );
        const data = await response.json();

        if (!response.ok || !data.movie) {
          throw new Error(data.error || "Movie detail load nahi ho saki");
        }

        setMovie(data.movie);
        if (data.source === "fallback" && data.warning) {
          setErr(data.warning);
        }
      } catch (error) {
        if (error.name === "AbortError") {
          setErr("Network slow hai, dobara try karein.");
        } else {
          setErr(error?.message || "Kuch galat ho gaya");
        }
      } finally {
        clearTimeout(timeout);
        setLoading(false);
      }
    }

    fetchData();

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [id]);

  if (loading) {
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );
  }

  if (!movie) {
    return (
      <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        <h2>{err || "Movie details nahi mili."}</h2>
        <button className="back-button" onClick={() => navigate(-1)}>
          Go back
        </button>
      </div>
    );
  }

  const title = movie.title || movie.name || "Untitled Movie";
  const fallbackPoster = `https://placehold.co/500x750?text=${encodeURIComponent(
    title
  )}`;
  const posterSrc = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : fallbackPoster;

  return (
    <div>
      <div className="detail-container">
        <div className="detail-card">
          <img
            src={posterSrc}
            alt={title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackPoster;
            }}
          />

          <div className="detail-info">
            <h1>{title}</h1>
            <p>
              <strong>Release Date:</strong> {movie.release_date || "N/A"}
            </p>

            {err && (
              <p style={{ color: "#ff6b6b", textAlign: "center" }}>{err}</p>
            )}

            <p>
              <strong>Rating:</strong>{" "}
              {typeof movie.vote_average === "number"
                ? movie.vote_average.toFixed(1)
                : "N/A"}
            </p>
            <p>
              <strong>Runtime:</strong>{" "}
              {typeof movie.runtime === "number" && movie.runtime > 0
                ? `${movie.runtime} minutes`
                : "N/A"}
            </p>
            <p>
              <strong>Language:</strong> {movie.original_language || "N/A"}
            </p>

            <div className="button-group">
              <button
                className="watch-button"
                onClick={() =>
                  navigate(`/WatchMovie/${id}`, { state: { movie } })
                }
              >
                Watch Movie
              </button>
              <button
                className="back-button"
                onClick={() => navigate(-1)}
              >
                Go back
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewMovieDetail;
