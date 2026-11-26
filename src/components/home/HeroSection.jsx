import React from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { CAFE_CONFIG } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const HeroSection = () => {
  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: '84vh', md: '92vh' },
        display: 'flex',
        alignItems: 'center',
        backgroundImage: 'url(/images/hero-healthy-spread.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Dark warm gradient overlay for readable typography */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(95deg, rgba(18, 25, 20, 0.84) 0%, rgba(18, 25, 20, 0.6) 55%, rgba(18, 25, 20, 0.32) 100%)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: { xs: 10, md: 8 }, pb: 6 }}>
        <Box sx={{ maxWidth: 670 }}>
          <Typography
            variant="overline"
            sx={{
              display: 'inline-block',
              color: brandColors.sand,
              fontSize: { xs: '0.72rem', sm: '0.78rem' },
              letterSpacing: '0.2em',
              mb: 2,
              pb: 0.75,
              borderBottom: '1px solid rgba(217, 203, 184, 0.45)',
            }}
          >
            FRESH • NATURAL • DELICIOUS
          </Typography>

          <Typography
            variant="h1"
            sx={{
              color: brandColors.white,
              fontSize: { xs: '2.35rem', sm: '3.2rem', md: '3.95rem' },
              fontWeight: 600,
              lineHeight: 1.1,
              mb: 2.5,
            }}
          >
            {CAFE_CONFIG.tagline}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: { xs: '1rem', sm: '1.12rem', md: '1.18rem' },
              lineHeight: 1.7,
              mb: 4,
              maxWidth: 560,
            }}
          >
            Discover delicious, nourishing meals made with fresh ingredients and a little
            love. A better way to enjoy your everyday favourites.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              component={RouterLink}
              to="/menu"
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 3.5,
                py: 1.45,
                fontSize: '0.98rem',
                backgroundColor: brandColors.olive,
                '&:hover': {
                  backgroundColor: brandColors.oliveDark,
                },
              }}
            >
              Explore Menu
            </Button>

            <Button
              component={RouterLink}
              to="/reservations"
              variant="outlined"
              size="large"
              startIcon={<EventAvailableOutlinedIcon />}
              sx={{
                px: 3.5,
                py: 1.45,
                fontSize: '0.98rem',
                color: brandColors.white,
                borderColor: 'rgba(255, 255, 255, 0.8)',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                '&:hover': {
                  borderColor: brandColors.white,
                  backgroundColor: 'rgba(255, 255, 255, 0.16)',
                },
              }}
            >
              Book a Table
            </Button>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default HeroSection;
