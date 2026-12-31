import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GitHubIcon from '@mui/icons-material/GitHub';
import { projects } from '../../data.json';
import ProjectItem from './ProjectItem';

const FILTERS = ['All', 'React', 'Redux', 'Node.js', 'MongoDB', 'Firebase'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.technology.includes(activeFilter));
  }, [activeFilter]);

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
        <Stack spacing={1.5} sx={{ mb: 4 }}>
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
            A curated collection of full-stack web applications. Click any card for details or
            filter by technology.
          </Typography>
        </Stack>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <Chip
                key={filter}
                label={filter}
                clickable
                onClick={() => setActiveFilter(filter)}
                variant={isSelected ? 'filled' : 'outlined'}
                color={isSelected ? 'primary' : 'default'}
                sx={{
                  borderColor: 'divider',
                  ...(isSelected ? {} : { color: 'text.secondary' }),
                }}
              />
            );
          })}
        </Box>

        <Grid container spacing={3}>
          {filteredProjects.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.name}>
              <ProjectItem project={item} onSelect={setSelectedProject} />
            </Grid>
          ))}
        </Grid>
      </Container>

      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: '#111114',
              backgroundImage: 'none',
              border: '1px solid',
              borderColor: 'divider',
            },
          },
        }}
      >
        {selectedProject && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                pr: 2,
              }}
            >
              <Typography variant="h6" component="span">
                {selectedProject.name}
              </Typography>
              <IconButton
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'divider' }}>
              <Box
                component="img"
                src={selectedProject.img}
                alt={selectedProject.name}
                sx={{
                  width: '100%',
                  maxHeight: 280,
                  objectFit: 'cover',
                  borderRadius: 2,
                  mb: 2.5,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              />
              <Typography variant="body1" color="text.secondary" sx={{ mb: 2.5, lineHeight: 1.7 }}>
                {selectedProject.description}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                {selectedProject.technology.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(99, 102, 241, 0.1)',
                      border: '1px solid',
                      borderColor: 'rgba(99, 102, 241, 0.25)',
                      color: 'text.primary',
                    }}
                  />
                ))}
              </Box>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2, gap: 1 }}>
              <Button
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<GitHubIcon fontSize="small" />}
                sx={{ borderColor: 'divider', color: 'text.primary' }}
              >
                Source Code
              </Button>
              <Button
                href={selectedProject.website}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                endIcon={<OpenInNewIcon fontSize="small" />}
              >
                Live Demo
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Projects;
