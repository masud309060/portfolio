import React, { useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import avatar from '../../assets/images/linkedin_image.png';
import SocialMediaList from '../SocialMediaList/SocialMediaList';
import useTypewriter from '../../hooks/useTypewriter';

const ROLES = [
  'Senior Software Engineer',
  'Full-Stack SaaS Developer',
  'React & Next.js Specialist',
  'Node.js & PostgreSQL Engineer',
];

const EMAIL = 'masud309060@gmail.com';

const Header = () => {
  const typedRole = useTypewriter(ROLES);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 25, active: false });
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <Box
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 7, md: 11 },
        pb: { xs: 7, md: 11 },
        background: spotlight.active
          ? `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(99, 102, 241, 0.13), transparent 50%), radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99, 102, 241, 0.16), transparent)`
          : 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99, 102, 241, 0.16), transparent)',
        transition: 'background 0.15s ease',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }} sx={{ order: { xs: 2, md: 1 } }}>
            <Stack
              spacing={2.75}
              sx={{
                alignItems: { xs: 'center', md: 'flex-start' },
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: { xs: 'center', md: 'flex-start' } }}>
                <Chip
                  icon={
                    <FiberManualRecordIcon
                      sx={{ fontSize: '10px !important', color: 'secondary.main' }}
                    />
                  }
                  label="5+ Years Experience · Dhaka, BD"
                  variant="outlined"
                  sx={{
                    borderColor: 'rgba(16, 185, 129, 0.35)',
                    bgcolor: 'rgba(16, 185, 129, 0.08)',
                    color: 'secondary.light',
                  }}
                />
                <Tooltip title={copied ? 'Copied!' : 'Copy email address'} arrow>
                  <Chip
                    clickable
                    onClick={handleCopyEmail}
                    icon={
                      copied ? (
                        <CheckIcon sx={{ fontSize: '15px !important', color: 'secondary.light' }} />
                      ) : (
                        <ContentCopyIcon sx={{ fontSize: '14px !important' }} />
                      )
                    }
                    label={copied ? 'Copied!' : EMAIL}
                    variant="outlined"
                    sx={{
                      borderColor: 'divider',
                      bgcolor: 'rgba(255, 255, 255, 0.03)',
                      color: 'text.secondary',
                      '&:hover': {
                        borderColor: 'primary.main',
                        color: 'text.primary',
                      },
                    }}
                  />
                </Tooltip>
              </Box>

              <Box>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.4rem', sm: '3.2rem', md: '3.75rem' },
                    lineHeight: 1.1,
                    mb: 1.25,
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
                  variant="h5"
                  sx={{
                    minHeight: { xs: 32, md: 36 },
                    color: 'text.primary',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: { xs: '1.05rem', sm: '1.25rem', md: '1.35rem' },
                    fontWeight: 500,
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  {typedRole}
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      display: 'inline-block',
                      width: '2px',
                      height: '1.15em',
                      bgcolor: 'primary.light',
                      ml: 0.75,
                      '@keyframes blink': {
                        '0%, 49%': { opacity: 1 },
                        '50%, 100%': { opacity: 0 },
                      },
                      animation: 'blink 1s infinite',
                    }}
                  />
                </Typography>
              </Box>

              <Typography
                variant="body1"
                color="text.secondary"
                sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, maxWidth: 600, lineHeight: 1.7 }}
              >
                Specializing in scalable SaaS and web applications with JavaScript, React, Next.js,
                Node.js, and PostgreSQL—backed by strong algorithmic problem-solving foundations.
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{ width: { xs: '100%', sm: 'auto' } }}
              >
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

              <Box sx={{ pt: 0.5 }}>
                <SocialMediaList />
              </Box>
            </Stack>
          </Grid>

          <Grid
            size={{ xs: 12, md: 5 }}
            sx={{ display: 'flex', justifyContent: 'center', order: { xs: 1, md: 2 } }}
          >
            <Box
              sx={{
                position: 'relative',
                p: 1,
                borderRadius: '28px',
                background:
                  'linear-gradient(135deg, rgba(99, 102, 241, 0.45), rgba(16, 185, 129, 0.25))',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <Avatar
                src={avatar}
                alt="Md Masud Rana"
                variant="rounded"
                sx={{
                  width: { xs: 190, sm: 260, md: 320 },
                  height: { xs: 190, sm: 260, md: 320 },
                  borderRadius: '24px',
                  bgcolor: 'background.paper',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={copied}
        autoHideDuration={2200}
        onClose={() => setCopied(false)}
        message="Email copied to clipboard"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
};

export default Header;
