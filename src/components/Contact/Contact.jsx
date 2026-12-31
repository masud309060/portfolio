import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SocialMediaList from '../SocialMediaList/SocialMediaList';
import { EMAILJS_CONFIG } from '../../config/constants';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', message: 'Please fill in your name, email, and message.' });
      return;
    }

    setSending(true);
    setStatus({ type: '', message: '' });

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        formRef.current,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus({ type: 'success', message: 'Message sent successfully! I will get back to you soon.' });
      setFormData({ name: '', email: '', message: '' });
      formRef.current.reset();
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Could not send message right now. Please reach out via LinkedIn or GitHub.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 10 },
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 5 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack
              spacing={2.5}
              sx={{
                alignItems: { xs: 'center', md: 'flex-start' },
                textAlign: { xs: 'center', md: 'left' },
              }}
            >
              <Typography
                variant="overline"
                sx={{ color: 'primary.light', fontWeight: 700, letterSpacing: 1.5 }}
              >
                Get In Touch
              </Typography>
              <Typography variant="h3" sx={{ fontSize: { xs: '1.85rem', md: '2.35rem' } }}>
                Get in touch.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                Feel free to reach out for technical discussions, knowledge sharing, or
                professional inquiries. You can send a message here or connect via my social and
                coding profiles.
              </Typography>
              <Box sx={{ pt: 1 }}>
                <SocialMediaList />
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Box component="form" ref={formRef} onSubmit={handleSubmit} noValidate>
                  <Stack spacing={2.5}>
                    {status.message && (
                      <Alert severity={status.type} variant="outlined">
                        {status.message}
                      </Alert>
                    )}

                    <TextField
                      required
                      fullWidth
                      name="name"
                      label="Name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    <TextField
                      required
                      fullWidth
                      type="email"
                      name="email"
                      label="Email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <TextField
                      required
                      fullWidth
                      multiline
                      rows={4}
                      name="message"
                      label="Message"
                      placeholder="Write your message..."
                      value={formData.message}
                      onChange={handleChange}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={sending}
                      endIcon={<SendIcon />}
                    >
                      {sending ? 'Sending...' : 'Send Message'}
                    </Button>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
