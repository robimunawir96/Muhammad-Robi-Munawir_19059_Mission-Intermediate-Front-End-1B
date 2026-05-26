import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Play, Info } from 'lucide-react';
import Button from '../Button/Button';
import './Hero.css';

const Hero = ({ heroes = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (heroes.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroes.length);
    }, 6000); // Change hero every 6 seconds

    return () => clearInterval(interval);
  }, [heroes]);

  if (!heroes || heroes.length === 0) return null;

  const currentHero = heroes[currentIndex];

  return (
    <div className="hero">
      {heroes.map((hero, index) => (
        <div 
          key={hero.id} 
          className="hero-bg" 
          style={{ 
            opacity: index === currentIndex ? 1 : 0, 
            transition: 'opacity 1s ease-in-out',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%'
          }}
        >
          <Image src={hero.image} alt={hero.title} className="hero-img" fill priority={index === 0} sizes="100vw" />
          <div className="hero-vignette"></div>
        </div>
      ))}
      <div className="hero-content">
        <h1 className="hero-title">{currentHero.title}</h1>
        {currentHero.rating && <div className="hero-rating">{currentHero.rating} Match</div>}
        <p className="hero-description">{currentHero.description}</p>
        <div className="hero-actions">
          <Button variant="primary" size="lg" icon={Play}>
            Play
          </Button>
          <Button variant="secondary" size="lg" icon={Info}>
            More Info
          </Button>
        </div>
      </div>
      <div className="hero-indicators">
        {heroes.map((_, index) => (
          <button
            key={index}
            className={`hero-indicator ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
