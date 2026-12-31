import React from 'react';
import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import { projects } from '../../data.json';
import ProjectItem from './ProjectItem';

const Projects = () => {
  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 8, md: 10 },
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={1.5} sx={{ mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.light', fontWeight: 700, letterSpacing: 1.5 }}
          >
            Selected Work
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Featured Projects
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620 }}>
            A curated collection of full-stack web applications and responsive interfaces.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {projects.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.name}>
              <ProjectItem project={item} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
