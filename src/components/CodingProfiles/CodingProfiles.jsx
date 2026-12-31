import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import GitHubIcon from '@mui/icons-material/GitHub';
import { PROFILE_CONSTANTS, SOCIAL_URLS } from '../../config/constants';

const CodingProfiles = () => {
  const [cfStats, setCfStats] = useState(null);

  useEffect(() => {
    let active = true;
    fetch(`https://codeforces.com/api/user.info?handles=${PROFILE_CONSTANTS.codeforcesHandle}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.status === 'OK' && data.result?.[0]) {
          setCfStats(data.result[0]);
        }
      })
      .catch(() => {
        // Fallback silently to static card details if offline or rate-limited
      });
    return () => {
      active = false;
    };
  }, []);

  const profiles = [
    {
      platform: 'Codeforces',
      handle: PROFILE_CONSTANTS.codeforcesHandle,
      url: SOCIAL_URLS.codeforces,
      icon: <EmojiEventsIcon sx={{ color: '#f59e0b' }} />,
      badge: cfStats?.rank ? `${cfStats.rank} (${cfStats.rating ?? 'unrated'})` : 'Algorithmic Contests',
      description: cfStats?.maxRating
        ? `Max Rating: ${cfStats.maxRating} · Practicing data structures, graphs, and DP.`
        : 'Solving algorithmic challenges and participating in rated rounds.',
    },
    {
      platform: 'HackerRank',
      handle: 'masud309060',
      url: SOCIAL_URLS.hackerrank,
      icon: <TerminalIcon sx={{ color: '#10b981' }} />,
      badge: 'Problem Solving',
      description: 'Core problem solving, JavaScript, SQL, and interview preparation tracks.',
    },
    {
      platform: 'CodeChef',
      handle: 'masud309060',
      url: SOCIAL_URLS.codechef,
      icon: <CodeIcon sx={{ color: '#fb923c' }} />,
      badge: 'Competitive Coding',
      description: 'Regular practice on arrays, greedy algorithms, math, and implementation.',
    },
    {
      platform: 'GitHub',
      handle: '@masud309060',
      url: SOCIAL_URLS.github,
      icon: <GitHubIcon sx={{ color: '#e4e4e7' }} />,
      badge: 'Open Source & Repos',
      description: 'Full-stack MERN applications, UI experiments, and coding solutions.',
    },
  ];

  return (
    <Box
      id="coding"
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
            Problem Solving & Profiles
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Competitive Programming & Code
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640 }}>
            Where I sharpen algorithms, data structures, and ship open-source projects.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {profiles.map((profile) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={profile.platform}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-3px)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        borderRadius: 2,
                        bgcolor: 'rgba(255, 255, 255, 0.04)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {profile.icon}
                    </Box>
                    <Chip
                      label={profile.badge}
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: 'divider', color: 'text.secondary' }}
                    />
                  </Stack>

                  <Typography variant="h6" gutterBottom>
                    {profile.platform}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      mb: 1.5,
                      color: 'primary.light',
                      fontFamily: '"JetBrains Mono", monospace',
                    }}
                  >
                    {profile.handle}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {profile.description}
                  </Typography>
                </CardContent>

                <Box sx={{ px: 3, pb: 2.5 }}>
                  <Button
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    endIcon={<OpenInNewIcon fontSize="small" />}
                    sx={{ px: 0, color: 'text.primary', '&:hover': { color: 'primary.light' } }}
                  >
                    Visit Profile
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CodingProfiles;

