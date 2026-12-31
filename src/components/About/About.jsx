import React from 'react';
import { Box, Card, CardContent, Container, Grid, Stack, Typography } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import SpeedIcon from '@mui/icons-material/Speed';
import PsychologyIcon from '@mui/icons-material/Psychology';

const highlights = [
  {
    icon: <LayersIcon color="primary" />,
    title: 'Full-Stack Architecture',
    description:
      'End-to-end web apps, micro-frontends, REST APIs, and authentication systems using React, Next.js, Node.js, Express.js, and PostgreSQL.',
  },
  {
    icon: <PsychologyIcon color="secondary" />,
    title: 'Algorithmic Mindset',
    description:
      'Active competitive programmer on Codeforces, CodeChef, and HackerRank—focused on clean complexity and edge cases.',
  },
  {
    icon: <SpeedIcon sx={{ color: '#38bdf8' }} />,
    title: 'Modern UI Engineering',
    description:
      'Responsive, accessible interfaces built with Material UI, semantic HTML, and performance-conscious components.',
  },
];

const About = () => {
  return (
    <Box
      id="about"
      sx={{
        py: { xs: 8, md: 10 },
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={1.5} sx={{ mb: 5, maxWidth: 720 }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.light', fontWeight: 700, letterSpacing: 1.5 }}
          >
            About Me
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Building reliable web products with strong problem-solving fundamentals.
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.75 }}>
            I&apos;m a Senior Software Engineer specializing in building scalable, reliable, and
            user-focused web applications. My core expertise spans JavaScript, React, Next.js,
            Node.js, Express.js, and PostgreSQL—with hands-on experience in micro-frontends, REST
            APIs, and authentication systems.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {highlights.map((item) => (
            <Grid size={{ xs: 12, md: 4 }} key={item.title}>
              <Card
                sx={{
                  height: '100%',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                  '&:hover': {
                    borderColor: 'rgba(99, 102, 241, 0.45)',
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      bgcolor: 'rgba(255, 255, 255, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
