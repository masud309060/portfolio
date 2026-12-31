import React from 'react';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GitHubIcon from '@mui/icons-material/GitHub';

const ProjectItem = ({ project }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'border-color 0.2s ease, transform 0.2s ease',
        '&:hover': {
          borderColor: 'rgba(99, 102, 241, 0.5)',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <Box sx={{ overflow: 'hidden', borderBottom: '1px solid', borderColor: 'divider' }}>
        <CardMedia
          component="img"
          height="200"
          image={project.img}
          alt={project.name}
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.35s ease',
            '&:hover': { transform: 'scale(1.03)' },
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography variant="h6" gutterBottom>
          {project.name}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2.5, lineHeight: 1.65 }}
        >
          {project.description}
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={0.75}>
          {project.technology.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid',
                borderColor: 'divider',
                color: 'text.secondary',
              }}
            />
          ))}
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 3, pb: 2.5, pt: 0, gap: 1 }}>
        <Button
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          variant="contained"
          size="small"
          endIcon={<OpenInNewIcon fontSize="small" />}
        >
          Live Demo
        </Button>
        <Button
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          size="small"
          startIcon={<GitHubIcon fontSize="small" />}
          sx={{ borderColor: 'divider', color: 'text.primary' }}
        >
          Code
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProjectItem;
