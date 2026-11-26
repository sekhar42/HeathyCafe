import React from 'react';
import {
  Box,
  Container,
  Divider,
  Grid,
  IconButton,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import { Link as RouterLink } from 'react-router-dom';
import { CAFE_CONFIG } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About', path: '/about' },
  { label: 'Book a Table', path: '/reservations' },
  { label: 'Contact', path: '/contact' },
  { label: 'Shopping Bag', path: '/cart' },
];

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: brandColors.olive,
        color: brandColors.white,
        pt: { xs: 7, md: 9 },
        pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 5 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, md: 4.5 }}>
            <Typography
              variant="h5"
              sx={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700,
                color: brandColors.white,
                mb: 0.5,
              }}
            >
              {CAFE_CONFIG.name}
            </Typography>
            <Typography
              variant="overline"
              sx={{ color: brandColors.sand, display: 'block', mb: 2, fontSize: '0.68rem' }}
            >
              {CAFE_CONFIG.tagline}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255,255,255,0.8)', mb: 3, maxWidth: 350 }}
            >
              A contemporary cafe dedicated to fresh ingredients, balanced everyday meals,
              nourishing smoothie bowls, protein plates, and specialty coffee.
            </Typography>

            <Stack direction="row" spacing={1}>
              <IconButton
                aria-label="Instagram placeholder link"
                href={CAFE_CONFIG.contact.socials.instagram}
                onClick={(e) => e.preventDefault()}
                sx={{
                  color: brandColors.white,
                  border: '1px solid rgba(255,255,255,0.22)',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="Facebook placeholder link"
                href={CAFE_CONFIG.contact.socials.facebook}
                onClick={(e) => e.preventDefault()}
                sx={{
                  color: brandColors.white,
                  border: '1px solid rgba(255,255,255,0.22)',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <FacebookIcon fontSize="small" />
              </IconButton>
              <IconButton
                aria-label="YouTube placeholder link"
                href={CAFE_CONFIG.contact.socials.youtube}
                onClick={(e) => e.preventDefault()}
                sx={{
                  color: brandColors.white,
                  border: '1px solid rgba(255,255,255,0.22)',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
                }}
              >
                <YouTubeIcon fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 5, md: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mb: 2, color: brandColors.sand }}
            >
              Quick Links
            </Typography>
            <Stack spacing={1.15}>
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.path}
                  component={RouterLink}
                  to={item.path}
                  underline="none"
                  sx={{
                    color: 'rgba(255,255,255,0.82)',
                    fontSize: '0.9rem',
                    '&:hover': { color: brandColors.white },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          {/* Contact & Opening Hours Placeholders */}
          <Grid size={{ xs: 12, sm: 7, md: 4.5 }}>
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 600, mb: 2, color: brandColors.sand }}
            >
              Visit & Opening Hours
            </Typography>
            <Stack spacing={1.5}>
              <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                <LocationOnOutlinedIcon sx={{ fontSize: 19, color: brandColors.sand, mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
                  {CAFE_CONFIG.contact.addressPlaceholder}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center' }}>
                <PhoneOutlinedIcon sx={{ fontSize: 19, color: brandColors.sand }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
                  {CAFE_CONFIG.contact.phonePlaceholder}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'center' }}>
                <EmailOutlinedIcon sx={{ fontSize: 19, color: brandColors.sand }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
                  {CAFE_CONFIG.contact.emailPlaceholder}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                <AccessTimeOutlinedIcon sx={{ fontSize: 19, color: brandColors.sand, mt: 0.2 }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.82)' }}>
                  {CAFE_CONFIG.contact.hoursPlaceholder}
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.14)', my: 4 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 1.5,
          }}
        >
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.72)' }}>
            © {CURRENT_YEAR} {CAFE_CONFIG.name}. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.68)' }}>
            Nutrition values are approximate estimates. Frontend demonstration ordering & reservations only.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
