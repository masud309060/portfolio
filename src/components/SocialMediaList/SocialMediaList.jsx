import React from 'react';
import { IconButton, Stack, Tooltip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { SOCIAL_URLS } from '../../config/constants';

export const socialLinks = [
  {
    name: 'GitHub',
    url: SOCIAL_URLS.github,
    icon: <GitHubIcon fontSize="small" />,
  },
  {
    name: 'LinkedIn',
    url: SOCIAL_URLS.linkedin,
    icon: <LinkedInIcon fontSize="small" />,
  },
  {
    name: 'Codeforces',
    url: SOCIAL_URLS.codeforces,
    icon: <EmojiEventsIcon fontSize="small" />,
  },
  {
    name: 'CodeChef',
    url: SOCIAL_URLS.codechef,
    icon: <CodeIcon fontSize="small" />,
  },
  {
    name: 'HackerRank',
    url: SOCIAL_URLS.hackerrank,
    icon: <TerminalIcon fontSize="small" />,
  },
];

const SocialMediaList = () => {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      useFlexGap
      sx={{ flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}
    >
      {socialLinks.map((item) => (
        <Tooltip key={item.name} title={item.name} arrow>
          <IconButton
            component="a"
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            sx={{
              color: 'text.secondary',
              bgcolor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.2s ease',
              '&:hover': {
                color: 'primary.light',
                borderColor: 'primary.main',
                bgcolor: 'rgba(99, 102, 241, 0.12)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            {item.icon}
          </IconButton>
        </Tooltip>
      ))}
    </Stack>
  );
};

export default SocialMediaList;
