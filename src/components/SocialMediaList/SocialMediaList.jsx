import React from 'react';
import { IconButton, Stack, Tooltip } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/masud309060',
    icon: <GitHubIcon fontSize="small" />,
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/masud309060/',
    icon: <LinkedInIcon fontSize="small" />,
  },
  {
    name: 'Codeforces',
    url: 'https://codeforces.com/profile/masud309060',
    icon: <EmojiEventsIcon fontSize="small" />,
  },
  {
    name: 'CodeChef',
    url: 'https://www.codechef.com/practice',
    icon: <CodeIcon fontSize="small" />,
  },
  {
    name: 'HackerRank',
    url: 'https://www.hackerrank.com/profile/masud309060',
    icon: <TerminalIcon fontSize="small" />,
  },
];

const SocialMediaList = () => {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      flexWrap="wrap"
      useFlexGap
      sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}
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
