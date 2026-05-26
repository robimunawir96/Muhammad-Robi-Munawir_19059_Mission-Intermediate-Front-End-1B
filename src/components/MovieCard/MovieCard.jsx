import React from 'react';
import Image from 'next/image';
import { Play, Plus } from 'lucide-react';
import './MovieCard.css';

const MovieCard = ({ title, image, rating, year, badge }) => {
  return (
    <div className="movie-card">
      <div className="movie-card-img-wrapper">
        <Image src={image} alt={title} className="movie-card-img" fill sizes="(max-width: 768px) 140px, 180px" />
        {badge && <div className="movie-card-badge">{badge}</div>}
        <div className="movie-card-overlay">
          <div className="movie-card-actions">
            <button className="movie-btn-icon play-btn" aria-label="Play">
              <Play size={20} fill="currentColor" />
            </button>
            <button className="movie-btn-icon add-btn" aria-label="Add to My List">
              <Plus size={20} />
            </button>
          </div>
          <div className="movie-card-info">
            <h4 className="movie-card-title">{title}</h4>
            <div className="movie-card-meta">
              <span className="movie-rating">{rating}</span>
              <span className="movie-year">{year}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
