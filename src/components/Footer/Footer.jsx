import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';
import SocialMediaList from '../SocialMediaList/SocialMediaList';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        borderTop: '1px solid',
        borderColor: 'divider',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
            textAlign: { xs: 'center', sm: 'left' },
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Md Masud Rana. Built with React &amp; Material UI.
          </Typography>
          <SocialMediaList />
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
