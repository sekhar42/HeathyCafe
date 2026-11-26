import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@mui/material';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import { RESERVATION_TIME_SLOTS } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const getTodayISO = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const ReservationForm = ({ onSubmitReservation }) => {
  const todayStr = getTodayISO();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    date: todayStr,
    time: '',
    guests: '2',
    specialRequests: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit mobile number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (!formData.date) {
      nextErrors.date = 'Reservation date is required';
    } else if (formData.date < todayStr) {
      nextErrors.date = 'Past dates cannot be selected';
    }
    if (!formData.time) {
      nextErrors.time = 'Please choose a time slot';
    }
    const guestCount = Number(formData.guests);
    if (!guestCount || guestCount < 1 || guestCount > 20) {
      nextErrors.guests = 'Enter between 1 and 20 guests';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitReservation({
      id: `HC-RES-${Math.floor(100000 + Math.random() * 900000)}`,
      ...formData,
      guests: Number(formData.guests),
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      noValidate
      elevation={0}
      sx={{
        width: '100%',
        minWidth: 0,
        p: { xs: 2.5, sm: 4 },
        borderRadius: 3,
        border: `1px solid ${brandColors.border}`,
        backgroundColor: brandColors.white,
        overflow: 'hidden',
      }}
    >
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
        Time slots are <strong>sample demonstration options only</strong> and do not
        reflect live table availability.
      </Alert>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12 }}>
          <TextField
            required
            fullWidth
            label="Name"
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
            label="Mobile Number"
            placeholder="10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange('mobile')}
            error={Boolean(errors.mobile)}
            helperText={errors.mobile}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="email"
            label="Email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange('email')}
            error={Boolean(errors.email)}
            helperText={errors.email}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            required
            fullWidth
            type="date"
            label="Reservation Date"
            value={formData.date}
            onChange={handleChange('date')}
            InputLabelProps={{ shrink: true }}
            inputProps={{ min: todayStr }}
            error={Boolean(errors.date)}
            helperText={errors.date}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <FormControl fullWidth required error={Boolean(errors.guests)}>
            <InputLabel id="guests-select-label">Number of Guests</InputLabel>
            <Select
              labelId="guests-select-label"
              label="Number of Guests"
              value={formData.guests}
              onChange={handleChange('guests')}
            >
              {[1, 2, 3, 4, 5, 6, 8, 10, 12, 16].map((num) => (
                <MenuItem key={num} value={String(num)}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </MenuItem>
              ))}
            </Select>
            {errors.guests && <FormHelperText>{errors.guests}</FormHelperText>}
          </FormControl>
        </Grid>

        {/* Responsive Grid for Time Slots */}
        <Grid size={{ xs: 12 }} sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.25 }}>
            Reservation Time (Sample Slots) *
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: 'repeat(2, minmax(0, 1fr))',
                sm: 'repeat(4, minmax(0, 1fr))',
                md: 'repeat(5, minmax(0, 1fr))',
              },
              gap: 1.25,
              width: '100%',
            }}
          >
            {RESERVATION_TIME_SLOTS.map((slot) => {
              const selected = formData.time === slot;
              return (
                <Chip
                  key={slot}
                  label={slot}
                  clickable
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, time: slot }));
                    if (errors.time) setErrors((prev) => ({ ...prev, time: '' }));
                  }}
                  sx={{
                    width: '100%',
                    height: 38,
                    backgroundColor: selected ? brandColors.olive : brandColors.ivory,
                    color: selected ? brandColors.white : brandColors.charcoal,
                    border: `1px solid ${selected ? brandColors.olive : brandColors.border}`,
                    fontWeight: selected ? 600 : 500,
                    '&:hover': {
                      backgroundColor: selected
                        ? brandColors.oliveDark
                        : 'rgba(38, 61, 50, 0.08)',
                    },
                  }}
                />
              );
            })}
          </Box>
          {errors.time && (
            <FormHelperText error sx={{ mt: 0.75 }}>
              {errors.time}
            </FormHelperText>
          )}
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Special Requests (Optional)"
            placeholder="Window seating, dietary notes, high chair..."
            value={formData.specialRequests}
            onChange={handleChange('specialRequests')}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            startIcon={<EventAvailableOutlinedIcon />}
            sx={{ py: 1.5 }}
          >
            Submit Demonstration Reservation
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default ReservationForm;
