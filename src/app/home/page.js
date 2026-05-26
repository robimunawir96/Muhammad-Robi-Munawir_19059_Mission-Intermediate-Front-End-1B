'use client';

import React from 'react';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import MovieRow from '../../components/MovieRow/MovieRow';
import '../home.css';

import MOVIE_DATA from '../../data/movies.json';
import HERO_DATA from '../../data/heroes.json';

export default function Home() {
  return (
    <div className="home-page">
      <Navbar isLoggedIn={true} />
      
      <Hero heroes={HERO_DATA} />

      <div className="content-section">
        <MovieRow title="Trending Now" movies={MOVIE_DATA.trendingNow} />
        <MovieRow title="Top Picks for You" movies={MOVIE_DATA.topPicks} />
        <MovieRow title="New Releases" movies={MOVIE_DATA.newReleases} />
        <MovieRow title="Action & Adventure" movies={MOVIE_DATA.actionMovies} />
      </div>
    </div>
  );
}
