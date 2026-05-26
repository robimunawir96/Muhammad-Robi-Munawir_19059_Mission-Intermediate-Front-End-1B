import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from '../MovieCard/MovieCard';
import './MovieRow.css';

const MovieRow = ({ title, movies }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);

  const handleScroll = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="movie-row-container">
      <h2 className="section-title">{title}</h2>
      <div className="movie-row-wrapper">
        <button 
          className={`row-nav-btn left ${!isMoved ? 'hidden' : ''}`}
          onClick={() => handleScroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft size={32} />
        </button>
        
        <div className="movie-row" ref={rowRef}>
          {movies.map((movie, index) => (
            <div className="movie-row-item" key={`${movie.id}-${index}`}>
              <MovieCard 
                title={movie.title}
                image={movie.image}
                rating={movie.rating}
                year={movie.year}
                badge={movie.badge}
              />
            </div>
          ))}
        </div>

        <button 
          className="row-nav-btn right"
          onClick={() => handleScroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
