import React from 'react';
import { Box, Button, Container, Grid, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import ImageWithFallback from '../common/ImageWithFallback';
import { brandColors } from '../../theme/theme';

const AboutSection = () => {
  return (
    <Box component="section" sx={{ py: { xs: 7, md: 11 }, backgroundColor: brandColors.ivory }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                borderRadius: 3,
                overflow: 'hidden',
                border: `1px solid ${brandColors.border}`,
                boxShadow: '0 14px 36px rgba(38, 61, 50, 0.08)',
                aspectRatio: '4 / 3',
              }}
            >
              <Box sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                <ImageWithFallback
                  src="/images/cafe-interior.jpg"
                  alt="Healthy Cafe serene sunlit interior dining room"
                  fallbackTitle="Healthy Cafe Interior"
                />
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              variant="overline"
              sx={{ color: brandColors.terracotta, display: 'block', mb: 1.5 }}
            >
              About Healthy Cafe
            </Typography>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.9rem', sm: '2.35rem', md: '2.7rem' },
                mb: 2.5,
                color: brandColors.charcoal,
              }}
            >
              Good Food. Better Choices.
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: brandColors.mutedText, mb: 4, fontSize: '1.04rem' }}
            >
              Founded by Rupam Bharti at the NIT Durgapur Campus, Healthy Cafe was born
              from a simple wish—to give students, faculty, and everyday diners a warm
              neighbourhood table where fresh ingredients, balanced meals, and honest
              flavours make eating well effortless.
            </Typography>

            <Button
              component={RouterLink}
              to="/menu"
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              Discover Our Menu
            </Button>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutSection;
