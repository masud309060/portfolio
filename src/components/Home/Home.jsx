import React from 'react';
import Header from '../Header/Header';
import Navbar from '../Navbar/Navbar';
import ParticleBackground from '../ParticleBackground/ParticleBackground';

const Home = () => {
  return (
    <>
      <ParticleBackground />
      <Navbar />
      <Header />
    </>
  );
};

export default Home;