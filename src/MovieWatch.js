
import React from 'react';
import './MovieWatch.css';
import { useNavigate, useParams } from 'react-router-dom';

function MovieWatch() {
  const { id } = useParams();
  const navigate = useNavigate();
  const embedUrl = `https://vidsrc.mov/embed/movie/${id}`;

  return (
    <div>
      <div className="video-frame">
        <iframe
          src={embedUrl}
          title="Movie Watch Player"
          width="80%"
          height="550px"
          allowFullScreen
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="btn-back">
        <button onClick={() => navigate(-1)}>Go back</button>
      </div>
    </div>
  );
}

export default MovieWatch;
