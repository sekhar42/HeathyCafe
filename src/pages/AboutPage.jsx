import React from 'react';
import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { CAFE_CONFIG } from '../data/cafeData';
import { brandColors } from '../theme/theme';

const PHILOSOPHY_PILLARS = [
  {
    title: 'Fresh Everyday Ingredients',
    description:
      'Seasonal produce, soaked nuts and seeds, fermented sourdoughs, whole millets, and cold-pressed juices prepared fresh each morning.',
  },
  {
    title: 'Balanced Nutrition, Real Flavour',
    description:
      'We pair lean proteins, complex carbs, and vibrant greens with bold herbs, house dressings, and Indian spices so eating well feels rewarding.',
  },
  {
    title: 'Mindful Everyday Dining',
    description:
      'A calm, natural space for students, working professionals, and fitness-minded guests seeking honest, approachable meals.',
  },
];

const AboutPage = () => {
  return (
    <Box sx={{ backgroundColor: brandColors.ivory }}>
      {/* Introduction */}
      <Box sx={{ py: { xs: 5, md: 8 }, borderBottom: `1px solid ${brandColors.border}` }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1.5 }}>
                About {CAFE_CONFIG.name} • Founded by Rupam Bharti
              </Typography>
              <Typography
                variant="h1"
                sx={{ fontSize: { xs: '2.1rem', sm: '2.9rem', md: '3.25rem' }, mb: 2.5 }}
              >
                {CAFE_CONFIG.tagline}
              </Typography>
              <Typography variant="body1" sx={{ color: brandColors.mutedText, mb: 2.25 }}>
                Healthy Cafe was opened by <strong>Rupam Bharti</strong> right inside the
                NIT Durgapur Campus after noticing how hard it was to find fresh,
                unprocessed, genuinely tasty meals between busy lectures, lab hours, and
                late workdays. What started as a personal mission to replace heavy fast
                food with vibrant everyday nutrition soon grew into a welcoming table for
                students, faculty, and families across Durgapur.
              </Typography>
              <Typography variant="body1" sx={{ color: brandColors.mutedText, mb: 3.5 }}>
                From cold-blended smoothies and berry acai bowls to grilled protein plates,
                comforting millet khichdi, and specialty coffee, every recipe reflects
                Rupam&apos;s belief that healthy food should feel warm, unhurried, and
                deeply satisfying.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button component={RouterLink} to="/menu" variant="contained" color="primary">
                  Explore Fresh Menu
                </Button>
                <Button component={RouterLink} to="/reservations" variant="outlined" color="primary">
                  Book a Table
                </Button>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  borderRadius: 3,
                  overflow: 'hidden',
                  border: `1px solid ${brandColors.border}`,
                  aspectRatio: '4 / 3',
                }}
              >
                <Box sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                  <ImageWithFallback
                    src="/images/cafe-interior.jpg"
                    alt="Healthy Cafe dining space"
                    fallbackTitle="Healthy Cafe Interior"
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Brand Philosophy & Fresh Ingredients */}
      <Box sx={{ py: { xs: 6, md: 9 }, backgroundColor: brandColors.white }}>
        <Container maxWidth="lg">
          <Box sx={{ maxWidth: 680, mb: 5 }}>
            <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1 }}>
              Our Philosophy
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' }, mb: 2 }}>
              Healthy Eating, Made Approachable
            </Typography>
            <Typography variant="body1" sx={{ color: brandColors.mutedText }}>
              We focus on whole foods, transparent ingredients, and balanced portions rather than
              restrictive fads.
            </Typography>
          </Box>

          <Grid container spacing={3} sx={{ mb: 6 }}>
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <Grid key={pillar.title} size={{ xs: 12, md: 4 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3.5,
                    height: '100%',
                    borderRadius: 3,
                    backgroundColor: brandColors.ivory,
                    border: `1px solid ${brandColors.border}`,
                  }}
                >
                  <Typography variant="h5" sx={{ mb: 1.5, color: brandColors.olive }}>
                    {pillar.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                    {pillar.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              position: 'relative',
              width: '100%',
              borderRadius: 3,
              overflow: 'hidden',
              border: `1px solid ${brandColors.border}`,
              aspectRatio: { xs: '16 / 10', md: '21 / 9' },
            }}
          >
            <Box sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
              <ImageWithFallback
                src="/images/hero-healthy-spread.jpg"
                alt="Fresh healthy bowls, avocado toast, and smoothies at Healthy Cafe"
                fallbackTitle="Healthy Cafe Spread"
              />
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default AboutPage;
