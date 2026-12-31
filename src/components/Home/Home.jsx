import React from 'react';
import { Box } from '@mui/material';
import Navbar from '../Navbar/Navbar';
import Header from '../Header/Header';
import About from '../About/About';
import Experience from '../Experience/Experience';
import CodingProfiles from '../CodingProfiles/CodingProfiles';
import Projects from '../Projects/Projects';
import Achievements from '../Achievements/Achievements';
import Skills from '../Skills/Skills';
import Contact from '../Contact/Contact';
import Footer from '../Footer/Footer';

const Home = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        position: 'relative',
      }}
    >
      <Navbar />
      <Box component="main">
        <Header />
        <About />
        <Experience />
        <CodingProfiles />
        <Projects />
        <Achievements />
        <Skills />
        <Contact />
      </Box>
      <Footer />
    </Box>
  );
};

export default Home;
