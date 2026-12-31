import React from 'react';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Typography,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import GitHubIcon from '@mui/icons-material/GitHub';

const ProjectItem = ({ project, onSelect }) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          borderColor: 'rgba(99, 102, 241, 0.5)',
          boxShadow: '0 12px 30px -12px rgba(99, 102, 241, 0.25)',
          transform: 'translateY(-4px)',
        },
        '&:hover .project-card-media': {
          transform: 'scale(1.03)',
        },
      }}
    >
      <CardActionArea
        onClick={() => onSelect(project)}
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          '& .MuiCardActionArea-focusHighlight': {
            opacity: 0,
          },
        }}
      >
        <Box sx={{ overflow: 'hidden', borderBottom: '1px solid', borderColor: 'divider' }}>
          <CardMedia
            className="project-card-media"
            component="img"
            height="200"
            image={project.img}
            alt={project.name}
            sx={{
              objectFit: 'cover',
              transition: 'transform 0.35s ease',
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
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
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
          </Box>
        </CardContent>
      </CardActionArea>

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
