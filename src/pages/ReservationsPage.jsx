import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { Link as RouterLink } from 'react-router-dom';
import ReservationForm from '../components/reservation/ReservationForm';
import { CAFE_CONFIG } from '../data/cafeData';
import { loadDemoReservations, saveDemoReservation } from '../utils/storage';
import { brandColors } from '../theme/theme';

const ReservationsPage = () => {
  const [confirmedReservation, setConfirmedReservation] = useState(null);
  const [savedReservations, setSavedReservations] = useState(() => loadDemoReservations());

  const handleSubmitReservation = (reservation) => {
    saveDemoReservation(reservation);
    setConfirmedReservation(reservation);
    setSavedReservations(loadDemoReservations());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '80vh', py: { xs: 4, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', maxWidth: 660, mx: 'auto', mb: 5 }}>
          <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1 }}>
            Dine With Us
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.1rem', sm: '2.8rem' }, mb: 1.5 }}>
            Reserve Your Table
          </Typography>
          <Typography variant="body1" sx={{ color: brandColors.mutedText }}>
            Join us for fresh bowls, nourishing everyday meals, and specialty coffee in a calm,
            welcoming space.
          </Typography>
        </Box>

        {confirmedReservation ? (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              maxWidth: 680,
              mx: 'auto',
              borderRadius: 3,
              border: `1px solid ${brandColors.border}`,
              backgroundColor: brandColors.white,
            }}
          >
            <Box sx={{ textAlign: 'center', mb: 3.5 }}>
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(38, 61, 50, 0.1)',
                  color: brandColors.olive,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mx: 'auto',
                  mb: 2,
                }}
              >
                <CheckCircleOutlineIcon sx={{ fontSize: 36 }} />
              </Box>
              <Chip
                label="Demonstration Reservation Saved"
                size="small"
                sx={{
                  backgroundColor: 'rgba(183, 121, 80, 0.14)',
                  color: brandColors.terracottaDark,
                  fontWeight: 600,
                  mb: 1.5,
                }}
              />
              <Typography variant="h3" sx={{ mb: 0.75 }}>
                Thank You, {confirmedReservation.name}
              </Typography>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Sample Reference: <strong>{confirmedReservation.id}</strong>
              </Typography>
            </Box>

            <Alert
              severity="info"
              sx={{
                mb: 3,
                borderRadius: 2.5,
                backgroundColor: brandColors.ivory,
                border: `1px solid ${brandColors.border}`,
                color: brandColors.charcoal,
              }}
            >
              Saved locally in your browser&apos;s <code>localStorage</code> for demonstration
              only. Real-time table availability is not connected.
            </Alert>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid size={{ xs: 12, sm: 4 }}>
                <Paper elevation={0} sx={{ p: 2, backgroundColor: brandColors.ivory, borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <CalendarTodayOutlinedIcon fontSize="small" sx={{ color: brandColors.olive }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Date
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2">{confirmedReservation.date}</Typography>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Paper elevation={0} sx={{ p: 2, backgroundColor: brandColors.ivory, borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <AccessTimeOutlinedIcon fontSize="small" sx={{ color: brandColors.olive }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Time Slot
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2">{confirmedReservation.time}</Typography>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <Paper elevation={0} sx={{ p: 2, backgroundColor: brandColors.ivory, borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <PeopleOutlineIcon fontSize="small" sx={{ color: brandColors.olive }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      Party Size
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2">
                    {confirmedReservation.guests}{' '}
                    {confirmedReservation.guests === 1 ? 'Guest' : 'Guests'}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {confirmedReservation.specialRequests && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="caption" sx={{ color: brandColors.mutedText }}>
                  Special Requests
                </Typography>
                <Typography variant="body2">{confirmedReservation.specialRequests}</Typography>
              </Box>
            )}

            <Divider sx={{ borderColor: brandColors.border, mb: 3 }} />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
              <Button
                variant="contained"
                color="primary"
                onClick={() => setConfirmedReservation(null)}
              >
                New Reservation
              </Button>
              <Button component={RouterLink} to="/menu" variant="outlined" color="primary">
                Explore Menu
              </Button>
            </Stack>
          </Paper>
        ) : (
          <Grid container spacing={4} alignItems="flex-start">
            <Grid size={{ xs: 12, md: 7.5 }} sx={{ minWidth: 0 }}>
              <ReservationForm onSubmitReservation={handleSubmitReservation} />
            </Grid>

            <Grid size={{ xs: 12, md: 4.5 }} sx={{ minWidth: 0 }}>
              <Stack spacing={3}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3.5,
                    borderRadius: 3,
                    border: `1px solid ${brandColors.border}`,
                    backgroundColor: brandColors.white,
                  }}
                >
                  <Typography variant="h5" sx={{ mb: 1.5 }}>
                    Cafe Hours
                  </Typography>
                  <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: 2 }}>
                    {CAFE_CONFIG.contact.hoursPlaceholder}
                  </Typography>
                  <Divider sx={{ borderColor: brandColors.border, my: 2 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.75 }}>
                    Location
                  </Typography>
                  <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                    {CAFE_CONFIG.contact.addressPlaceholder}
                  </Typography>
                </Paper>

                {savedReservations.length > 0 && (
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: `1px solid ${brandColors.border}`,
                      backgroundColor: brandColors.white,
                    }}
                  >
                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1.5 }}>
                      Saved Demo Reservations
                    </Typography>
                    <Stack spacing={1.25}>
                      {savedReservations.slice(0, 3).map((res) => (
                        <Box
                          key={res.id}
                          sx={{
                            p: 1.5,
                            borderRadius: 2,
                            backgroundColor: brandColors.ivory,
                            border: `1px solid ${brandColors.border}`,
                          }}
                        >
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {res.name} • {res.guests} Guests
                          </Typography>
                          <Typography variant="caption" sx={{ color: brandColors.mutedText }}>
                            {res.date} at {res.time} ({res.id})
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Paper>
                )}
              </Stack>
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default ReservationsPage;
