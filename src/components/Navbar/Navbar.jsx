import React, { useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import CodeIcon from '@mui/icons-material/Code';
import PersonIcon from '@mui/icons-material/Person';
import WorkIcon from '@mui/icons-material/Work';
import TerminalIcon from '@mui/icons-material/Terminal';
import AppsIcon from '@mui/icons-material/Apps';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LayersIcon from '@mui/icons-material/Layers';
import MailIcon from '@mui/icons-material/Mail';
import SocialMediaList from '../SocialMediaList/SocialMediaList';
import useActiveSection from '../../hooks/useActiveSection';

const navItems = [
  { id: 'about', label: 'About', href: '#about', icon: <PersonIcon fontSize="small" /> },
  { id: 'experience', label: 'Experience', href: '#experience', icon: <WorkIcon fontSize="small" /> },
  { id: 'coding', label: 'Coding', href: '#coding', icon: <TerminalIcon fontSize="small" /> },
  { id: 'projects', label: 'Projects', href: '#projects', icon: <AppsIcon fontSize="small" /> },
  { id: 'achievements', label: 'Achievements', href: '#achievements', icon: <WorkspacePremiumIcon fontSize="small" /> },
  { id: 'skills', label: 'Skills', href: '#skills', icon: <LayersIcon fontSize="small" /> },
  { id: 'contact', label: 'Contact', href: '#contact', icon: <MailIcon fontSize="small" /> },
];

const SECTION_IDS = ['home', ...navItems.map((item) => item.id)];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleToggle = () => setMobileOpen((prev) => !prev);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(9, 9, 11, 0.8)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: 'space-between', minHeight: 68 }}>
            <Stack
              component="a"
              href="#home"
              direction="row"
              spacing={1}
              sx={{ alignItems: 'center', textDecoration: 'none', color: 'text.primary' }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2,
                  bgcolor: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <CodeIcon fontSize="small" sx={{ color: '#fff' }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
                Masud<Box component="span" sx={{ color: 'primary.light' }}>.dev</Box>
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              sx={{ alignItems: 'center', display: { xs: 'none', md: 'flex' } }}
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Button
                    key={item.label}
                    href={item.href}
                    color="inherit"
                    sx={{
                      color: isActive ? 'primary.light' : 'text.secondary',
                      bgcolor: isActive ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                      '&:hover': { color: 'text.primary', bgcolor: 'rgba(255,255,255,0.05)' },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
              <Button
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="small"
                startIcon={<DownloadIcon />}
                sx={{ ml: 1 }}
              >
                Resume
              </Button>
            </Stack>

            <IconButton
              aria-label="Open navigation menu"
              onClick={handleToggle}
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: 'text.primary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: 2,
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleToggle}
        slotProps={{
          paper: {
            sx: {
              width: 290,
              bgcolor: '#0c0c0f',
              backgroundImage: 'none',
              borderLeft: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              flexDirection: 'column',
              height: '100%',
            },
          },
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 2,
                bgcolor: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CodeIcon fontSize="small" sx={{ color: '#fff' }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.15 }}>
                Masud<Box component="span" sx={{ color: 'primary.light' }}>.dev</Box>
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Senior Software Engineer
              </Typography>
            </Box>
          </Stack>

          <IconButton
            onClick={handleToggle}
            aria-label="Close navigation menu"
            size="small"
            sx={{
              color: 'text.secondary',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              '&:hover': { color: 'text.primary', bgcolor: 'rgba(255, 255, 255, 0.05)' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider />

        <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component="a"
                  href={item.href}
                  onClick={handleToggle}
                  sx={{
                    borderRadius: 2,
                    py: 1.1,
                    bgcolor: isActive ? 'rgba(99, 102, 241, 0.12)' : 'transparent',
                    color: isActive ? 'text.primary' : 'text.secondary',
                    '&:hover': {
                      bgcolor: 'rgba(99, 102, 241, 0.12)',
                      color: 'text.primary',
                      '& .MuiListItemIcon-root': { color: 'primary.light' },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{ minWidth: 36, color: isActive ? 'primary.light' : 'text.secondary' }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    slotProps={{ primary: { variant: 'body2', fontWeight: 600 } }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Divider />

        <Box sx={{ p: 2.5 }}>
          <Stack spacing={2}>
            <Button
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              fullWidth
              startIcon={<DownloadIcon />}
            >
              Download Resume
            </Button>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <SocialMediaList />
            </Box>
          </Stack>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
