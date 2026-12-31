import React from 'react';
import { Box, Card, CardContent, Chip, Container, Grid, Stack, Typography } from '@mui/material';

const skillGroups = [
  {
    title: 'Frontend & UI',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'Redux',
      'Next.js',
      'Material UI',
      'Bootstrap',
      'SASS / CSS3',
      'HTML5',
    ],
  },
  {
    title: 'Backend & Databases',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'Mongoose', 'MySQL', 'Firebase'],
  },
  {
    title: 'Tools & Workflow',
    items: ['Git', 'GitHub', 'VS Code', 'Chrome DevTools', 'Netlify', 'Figma', 'Photoshop'],
  },
];

const Skills = () => {
  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 8, md: 10 },
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(255, 255, 255, 0.01)',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={1.5} sx={{ mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: 'secondary.light', fontWeight: 700, letterSpacing: 1.5 }}
          >
            Tech Stack
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Skills &amp; Technologies
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {skillGroups.map((group) => (
            <Grid item xs={12} md={4} key={group.title}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    {group.title}
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1}>
                    {group.items.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        sx={{
                          bgcolor: 'rgba(99, 102, 241, 0.08)',
                          border: '1px solid',
                          borderColor: 'rgba(99, 102, 241, 0.25)',
                          color: 'text.primary',
                          '&:hover': {
                            bgcolor: 'rgba(99, 102, 241, 0.16)',
                          },
                        }}
                      />
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
