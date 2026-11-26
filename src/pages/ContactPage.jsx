import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import MapOutlinedIcon from '@mui/icons-material/MapOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import { CAFE_CONFIG } from '../data/cafeData';
import { brandColors } from '../theme/theme';

const ContactPage = () => {
  const { contact } = CAFE_CONFIG;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Name is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Valid email is required';
    }
    if (!formData.message.trim()) next.message = 'Please enter a message';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '80vh', py: { xs: 4, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: 5 }}>
          <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1 }}>
            Visit or Message Us
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.1rem', sm: '2.8rem' }, mb: 1.5 }}>
            Contact Healthy Cafe
          </Typography>
          <Typography variant="body1" sx={{ color: brandColors.mutedText }}>
            Have a question, table enquiry, or feedback? Reach out to us or drop by Healthy Cafe.
          </Typography>
        </Box>

        <Grid container spacing={4} alignItems="stretch">
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={3} sx={{ height: '100%' }}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4 },
                  borderRadius: 3,
                  border: `1px solid ${brandColors.border}`,
                  backgroundColor: brandColors.white,
                }}
              >
                <Typography variant="h5" sx={{ mb: 2.5 }}>
                  Cafe Information
                </Typography>

                <Stack spacing={2.25}>
                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <LocationOnOutlinedIcon sx={{ color: brandColors.olive, mt: 0.25 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Address
                      </Typography>
                      <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                        {contact.addressPlaceholder}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <PhoneOutlinedIcon sx={{ color: brandColors.olive, mt: 0.25 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Phone
                      </Typography>
                      <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                        {contact.phonePlaceholder}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <EmailOutlinedIcon sx={{ color: brandColors.olive, mt: 0.25 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Email
                      </Typography>
                      <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                        {contact.emailPlaceholder}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1.5 }}>
                    <AccessTimeOutlinedIcon sx={{ color: brandColors.olive, mt: 0.25 }} />
                    <Box>
                      <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                        Opening Hours
                      </Typography>
                      <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                        {contact.hoursPlaceholder}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Paper>

              <Paper
                elevation={0}
                sx={{
                  p: 3.5,
                  borderRadius: 3,
                  border: `1px solid ${brandColors.border}`,
                  backgroundColor: brandColors.sand,
                  textAlign: 'center',
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: 200,
                }}
              >
                <MapOutlinedIcon sx={{ fontSize: 34, color: brandColors.olive, mb: 1 }} />
                <Typography variant="h6" sx={{ mb: 0.75 }}>
                  NIT Durgapur Campus Location
                </Typography>
                <Typography variant="body2" sx={{ color: brandColors.charcoal }}>
                  {contact.mapEmbedNote}
                </Typography>
              </Paper>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Paper
              component="form"
              onSubmit={handleSubmit}
              noValidate
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                height: '100%',
                borderRadius: 3,
                border: `1px solid ${brandColors.border}`,
                backgroundColor: brandColors.white,
              }}
            >
              <Typography variant="h4" sx={{ mb: 1 }}>
                Send a Message
              </Typography>
              <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: 3 }}>
                Demonstration contact form — validated locally with no external submission.
              </Typography>

              <Divider sx={{ borderColor: brandColors.border, mb: 3 }} />

              {submitted && (
                <Alert
                  severity="success"
                  onClose={() => setSubmitted(false)}
                  sx={{ mb: 3, borderRadius: 2 }}
                >
                  Thank you! Your demonstration message was validated and recorded locally.
                </Alert>
              )}

              <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    required
                    fullWidth
                    label="Your Name"
                    value={formData.name}
                    onChange={handleChange('name')}
                    error={Boolean(errors.name)}
                    helperText={errors.name}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    required
                    fullWidth
                    type="email"
                    label="Email Address"
                    value={formData.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    fullWidth
                    label="Phone Number (Optional)"
                    value={formData.phone}
                    onChange={handleChange('phone')}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    required
                    fullWidth
                    multiline
                    rows={5}
                    label="Message"
                    value={formData.message}
                    onChange={handleChange('message')}
                    error={Boolean(errors.message)}
                    helperText={errors.message}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<SendOutlinedIcon />}
                    sx={{ px: 4, py: 1.4 }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactPage;
