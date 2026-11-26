import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { brandColors } from '../../theme/theme';

const ReservationBanner = () => {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 8, md: 11 },
        backgroundColor: brandColors.olive,
        color: brandColors.white,
        textAlign: 'center',
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="overline"
          sx={{ color: brandColors.sand, display: 'block', mb: 1.5 }}
        >
          Visit Healthy Cafe
        </Typography>

        <Typography
          variant="h2"
          sx={{
            fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
            color: brandColors.white,
            mb: 2,
          }}
        >
          Your Table Is Waiting
        </Typography>

        <Typography
          variant="body1"
          sx={{
            color: 'rgba(255, 255, 255, 0.86)',
            maxWidth: 540,
            mx: 'auto',
            mb: 4,
            fontSize: '1.05rem',
          }}
        >
          Join us for fresh food, good coffee and a welcoming atmosphere.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
        >
          <Button
            component={RouterLink}
            to="/reservations"
            variant="contained"
            size="large"
            startIcon={<EventAvailableOutlinedIcon />}
            sx={{
              backgroundColor: brandColors.terracotta,
              color: brandColors.white,
              px: 3.5,
              py: 1.45,
              '&:hover': {
                backgroundColor: brandColors.terracottaDark,
              },
            }}
          >
            Book a Table
          </Button>

          <Button
            component={RouterLink}
            to="/contact"
            variant="outlined"
            size="large"
            startIcon={<ChatBubbleOutlineIcon />}
            sx={{
              color: brandColors.white,
              borderColor: 'rgba(255, 255, 255, 0.72)',
              px: 3.5,
              py: 1.45,
              '&:hover': {
                borderColor: brandColors.white,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Contact Us
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default ReservationBanner;
