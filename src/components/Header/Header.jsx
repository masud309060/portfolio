import React from 'react';
import { Avatar, Box, Button, Chip, Container, Grid, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import avatar from '../../assets/images/linkedin_image.png';
import SocialMediaList from '../SocialMediaList/SocialMediaList';

const Header = () => {
  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 12 },
        pb: { xs: 8, md: 12 },
        background:
          'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99, 102, 241, 0.18), transparent)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={7}>
            <Stack spacing={3}>
              <Box>
                <Chip
                  icon={
                    <FiberManualRecordIcon
                      sx={{ fontSize: '10px !important', color: 'secondary.main' }}
                    />
                  }
                  label="Senior Software Engineer · 5+ Years Experience"
                  variant="outlined"
                  sx={{
                    borderColor: 'rgba(16, 185, 129, 0.35)',
                    bgcolor: 'rgba(16, 185, 129, 0.08)',
                    color: 'secondary.light',
                  }}
                />
              </Box>

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.75rem' },
                  lineHeight: 1.1,
                }}
              >
                Hi, I&apos;m{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(90deg, #818cf8 0%, #34d399 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Md Masud Rana
                </Box>
              </Typography>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: { xs: '1.05rem', md: '1.15rem' }, maxWidth: 600, lineHeight: 1.7 }}
              >
                I&apos;m a Senior Software Engineer based in Dhaka, specializing in building
                scalable SaaS and web applications with JavaScript, React, Next.js, Node.js, and
                PostgreSQL.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  href="#projects"
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                >
                  View Projects
                </Button>
                <Button
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="large"
                  startIcon={<DownloadIcon />}
                  sx={{
                    borderColor: 'divider',
                    color: 'text.primary',
                    '&:hover': { borderColor: 'primary.light', bgcolor: 'rgba(255,255,255,0.04)' },
                  }}
                >
                  Download Resume
                </Button>
              </Stack>

              <Box sx={{ pt: 1 }}>
                <SocialMediaList />
              </Box>
            </Stack>
          </Grid>

          <Grid item xs={12} md={5} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{
                position: 'relative',
                p: 1,
                borderRadius: '28px',
                background:
                  'linear-gradient(135deg, rgba(99, 102, 241, 0.4), rgba(16, 185, 129, 0.2))',
              }}
            >
              <Avatar
                src={avatar}
                alt="Md Masud Rana"
                variant="rounded"
                sx={{
                  width: { xs: 240, sm: 290, md: 320 },
                  height: { xs: 240, sm: 290, md: 320 },
                  borderRadius: '24px',
                  bgcolor: 'background.paper',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Header;
