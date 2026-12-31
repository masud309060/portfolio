import React, { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import certArtificialBrix from '../../assets/achievement/certificate_artificial_brix.jpg';
import certProgrammingHero from '../../assets/achievement/certificate_programming_hero.png';
import internArtificialBrixPdf from '../../assets/achievement/intern_artificial_brix.pdf';

const achievements = [
  {
    title: 'Software Engineering Internship',
    issuer: 'Artificial Brix',
    type: 'Internship Letter',
    description:
      'Completed hands-on internship contributing to production web features and collaborative engineering workflows.',
    file: internArtificialBrixPdf,
    isPdf: true,
  },
  {
    title: 'Internship Certificate',
    issuer: 'Artificial Brix',
    type: 'Certificate',
    description:
      'Recognized for completing the Artificial Brix internship program and delivering assigned development milestones.',
    image: certArtificialBrix,
    file: certArtificialBrix,
    isPdf: false,
  },
  {
    title: 'Complete Web Development',
    issuer: 'Programming Hero',
    type: 'Certificate',
    description:
      'Completed intensive full-stack MERN training covering React, Node.js, Express, MongoDB, and Firebase.',
    image: certProgrammingHero,
    file: certProgrammingHero,
    isPdf: false,
  },
];

const Achievements = () => {
  const [previewItem, setPreviewItem] = useState(null);

  return (
    <Box
      id="achievements"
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
            Credentials
          </Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
            Internship &amp; Certifications
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620 }}>
            Verified internship experience and full-stack development certifications.
          </Typography>
        </Stack>

        <Grid container spacing={3}>
          {achievements.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                  '&:hover': {
                    borderColor: 'rgba(99, 102, 241, 0.5)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                {item.image ? (
                  <Box
                    onClick={() => setPreviewItem(item)}
                    sx={{
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      cursor: 'pointer',
                      overflow: 'hidden',
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={item.image}
                      alt={item.title}
                      sx={{
                        objectFit: 'cover',
                        transition: 'transform 0.35s ease',
                        '&:hover': { transform: 'scale(1.03)' },
                      }}
                    />
                  </Box>
                ) : (
                  <Box
                    sx={{
                      height: 200,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1.5,
                      bgcolor: 'rgba(99, 102, 241, 0.08)',
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <PictureAsPdfIcon sx={{ fontSize: 52, color: 'primary.light' }} />
                    <Typography variant="caption" color="text.secondary">
                      PDF Document
                    </Typography>
                  </Box>
                )}

                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}
                  >
                    <Chip
                      icon={<WorkspacePremiumIcon fontSize="small" />}
                      label={item.type}
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: 'divider', color: 'secondary.light' }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {item.issuer}
                    </Typography>
                  </Stack>

                  <Typography variant="h6" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                    {item.description}
                  </Typography>
                </CardContent>

                <CardActions sx={{ px: 3, pb: 2.5, pt: 0 }}>
                  {item.isPdf ? (
                    <Button
                      href={item.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      size="small"
                      endIcon={<OpenInNewIcon fontSize="small" />}
                      sx={{ borderColor: 'divider', color: 'text.primary' }}
                    >
                      View PDF
                    </Button>
                  ) : (
                    <Button
                      onClick={() => setPreviewItem(item)}
                      variant="outlined"
                      size="small"
                      endIcon={<ZoomInIcon fontSize="small" />}
                      sx={{ borderColor: 'divider', color: 'text.primary' }}
                    >
                      View Certificate
                    </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Dialog
        open={Boolean(previewItem)}
        onClose={() => setPreviewItem(null)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: '#111114',
              backgroundImage: 'none',
              border: '1px solid',
              borderColor: 'divider',
            },
          },
        }}
      >
        {previewItem && (
          <>
            <DialogTitle
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                pr: 2,
              }}
            >
              <Typography variant="h6" component="span">
                {previewItem.title} · {previewItem.issuer}
              </Typography>
              <IconButton
                aria-label="Close certificate preview"
                onClick={() => setPreviewItem(null)}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'divider', p: 2 }}>
              <Box
                component="img"
                src={previewItem.image}
                alt={previewItem.title}
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 2,
                  display: 'block',
                }}
              />
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Achievements;
