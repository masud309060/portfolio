import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import WorkIcon from '@mui/icons-material/Work';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';

const experiences = [
  {
    role: 'Software Engineer',
    company: 'BT1',
    type: 'Full-time · Remote',
    period: 'Jan 2026 – Present',
    summary:
      'Contributing to scalable, reliable SaaS and web applications with JavaScript, React, Next.js, Node.js, and PostgreSQL.',
    skills: ['JavaScript', 'React', 'Next.js', 'PostgreSQL', 'SaaS'],
  },
  {
    role: 'Software Engineer (Web Development & Services)',
    company: 'Orangetoolz',
    type: 'Full-time · On-site (Dhaka)',
    period: 'Sep 2021 – Dec 2025 · 4 yrs 4 mos',
    summary:
      'Designed and built full-stack web applications, micro-frontends, REST APIs, and authentication systems across client and SaaS products.',
    skills: ['React', 'Node.js', 'Express.js', 'Micro-frontends', 'REST APIs'],
  },
  {
    role: 'Web Development Intern',
    company: 'Artificial Brix',
    type: 'Internship · Remote (West Bengal, India)',
    period: 'Mar 2021 – Jun 2021 · 4 mos',
    summary:
      'Collaborated on real-world web development projects following clean, maintainable, and efficient coding practices.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
];

const education = [
  {
    degree: "Bachelor's in Computer Science",
    institution: 'Uttara University',
    period: 'Jan 2023 – Dec 2026',
  },
  {
    degree: 'Bachelor of Science in Mathematics',
    institution: 'Government Titumir College',
    period: 'Jan 2019 – Dec 2021',
  },
];

const Experience = () => {
  return (
    <Box
      id="experience"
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
            Career &amp; Background
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Experience &amp; Education
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640 }}>
            5+ years of professional software engineering experience building production web
            applications and SaaS platforms.
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Stack spacing={2.5}>
              {experiences.map((exp) => (
                <Card
                  key={`${exp.company}-${exp.period}`}
                  sx={{
                    transition: 'border-color 0.2s ease',
                    '&:hover': { borderColor: 'rgba(99, 102, 241, 0.45)' },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Stack
                      direction={{ xs: 'column', sm: 'row' }}
                      spacing={1}
                      sx={{
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        mb: 1,
                      }}
                    >
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
                        <WorkIcon fontSize="small" color="primary" />
                        <Typography variant="h6">{exp.role}</Typography>
                      </Stack>
                      <Chip
                        label={exp.period}
                        size="small"
                        variant="outlined"
                        sx={{ borderColor: 'divider', color: 'secondary.light' }}
                      />
                    </Stack>

                    <Typography
                      variant="subtitle2"
                      sx={{ color: 'primary.light', mb: 1.5 }}
                    >
                      {exp.company} · {exp.type}
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2, lineHeight: 1.65 }}
                    >
                      {exp.summary}
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                      {exp.skills.map((skill) => (
                        <Chip
                          key={skill}
                          label={skill}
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
                </Card>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Stack spacing={2.5}>
              <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <SchoolOutlinedIcon color="secondary" /> Education
              </Typography>
              {education.map((edu) => (
                <Card key={edu.institution}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                      {edu.degree}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'primary.light', mb: 1 }}>
                      {edu.institution}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {edu.period}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Experience;
