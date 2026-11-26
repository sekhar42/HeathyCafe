import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Container,
  Dialog,
  DialogContent,
  Divider,
  Drawer,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import CloseIcon from '@mui/icons-material/Close';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';
import { CAFE_CONFIG } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isHomePage = location.pathname === '/';
  const isTransparent = isHomePage && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setSearchQuery('');
    if (trimmed) {
      navigate(`/menu?search=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/menu');
    }
  };

  const textColor = isTransparent ? brandColors.white : brandColors.charcoal;
  const subTextColor = isTransparent ? 'rgba(255,255,255,0.85)' : brandColors.terracotta;

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          backgroundColor: isTransparent
            ? 'transparent'
            : 'rgba(247, 245, 239, 0.92)',
          backdropFilter: isTransparent ? 'none' : 'blur(12px)',
          borderBottom: isTransparent
            ? '1px solid rgba(255, 255, 255, 0.14)'
            : `1px solid ${brandColors.border}`,
          color: textColor,
          transition:
            'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease, backdrop-filter 0.3s ease',
          backgroundImage: isTransparent
            ? 'linear-gradient(180deg, rgba(20, 26, 22, 0.52) 0%, rgba(20, 26, 22, 0) 100%)'
            : 'none',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 68, md: 78 },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            {/* Left: Healthy Cafe Wordmark */}
            <Box
              component={RouterLink}
              to="/"
              sx={{
                textDecoration: 'none',
                color: textColor,
                display: 'flex',
                flexDirection: 'column',
                lineHeight: 1.1,
                flexShrink: 0,
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  fontSize: { xs: '1.25rem', sm: '1.45rem' },
                  letterSpacing: '0.02em',
                  color: textColor,
                }}
              >
                {CAFE_CONFIG.name}
              </Typography>
              <Typography
                variant="overline"
                sx={{
                  fontSize: '0.6rem',
                  letterSpacing: '0.16em',
                  color: subTextColor,
                  lineHeight: 1.3,
                  mt: 0.2,
                }}
              >
                {CAFE_CONFIG.subTagline}
              </Typography>
            </Box>

            {/* Center: Desktop Navigation */}
            <Box
              component="nav"
              aria-label="Primary navigation"
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 4,
              }}
            >
              {NAV_LINKS.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Typography
                    key={link.path}
                    component={RouterLink}
                    to={link.path}
                    sx={{
                      textDecoration: 'none',
                      fontSize: '0.92rem',
                      fontWeight: active ? 600 : 500,
                      color: textColor,
                      position: 'relative',
                      py: 0.5,
                      transition: 'opacity 0.2s ease',
                      '&:hover': { opacity: 0.78 },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: 0,
                        bottom: 0,
                        width: active ? '100%' : '0%',
                        height: '2px',
                        backgroundColor: isTransparent
                          ? brandColors.sand
                          : brandColors.terracotta,
                        transition: 'width 0.25s ease',
                      },
                    }}
                  >
                    {link.label}
                  </Typography>
                );
              })}
            </Box>

            {/* Right: Search, Shopping Bag, Order Now */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1.25 } }}>
              <IconButton
                aria-label="Search menu"
                onClick={() => setSearchOpen(true)}
                sx={{ color: textColor }}
              >
                <SearchIcon />
              </IconButton>

              <IconButton
                aria-label={`Shopping bag with ${totalItems} items`}
                component={RouterLink}
                to="/cart"
                sx={{ color: textColor }}
              >
                <Badge
                  badgeContent={totalItems}
                  showZero={false}
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: brandColors.terracotta,
                      color: brandColors.white,
                      fontWeight: 600,
                      fontSize: '0.7rem',
                    },
                  }}
                >
                  <ShoppingBagOutlinedIcon />
                </Badge>
              </IconButton>

              <Button
                component={RouterLink}
                to="/menu"
                variant={isTransparent ? 'outlined' : 'contained'}
                color="primary"
                size="small"
                sx={{
                  display: { xs: 'none', md: 'inline-flex' },
                  ml: 1,
                  px: 2.3,
                  py: 1,
                  borderColor: isTransparent ? 'rgba(255,255,255,0.78)' : undefined,
                  color: brandColors.white,
                  backgroundColor: isTransparent
                    ? 'rgba(38, 61, 50, 0.5)'
                    : brandColors.olive,
                  '&:hover': {
                    backgroundColor: brandColors.oliveDark,
                    borderColor: brandColors.white,
                  },
                }}
              >
                Order Now
              </Button>

              <IconButton
                aria-label="Open mobile navigation menu"
                onClick={() => setDrawerOpen(true)}
                sx={{ display: { xs: 'inline-flex', md: 'none' }, color: textColor }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 290,
            backgroundColor: brandColors.ivory,
            color: brandColors.charcoal,
            p: 2.5,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Box>
            <Typography
              variant="h6"
              sx={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 }}
            >
              {CAFE_CONFIG.name}
            </Typography>
            <Typography variant="overline" sx={{ color: brandColors.terracotta, fontSize: '0.6rem' }}>
              {CAFE_CONFIG.subTagline}
            </Typography>
          </Box>
          <IconButton aria-label="Close navigation menu" onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: brandColors.border, mb: 1.5 }} />

        <List disablePadding>
          {[
            ...NAV_LINKS,
            { label: 'Reserve a Table', path: '/reservations' },
            { label: 'Shopping Bag', path: '/cart' },
          ].map((item) => {
            const active = location.pathname === item.path;
            return (
              <ListItemButton
                key={item.path}
                component={RouterLink}
                to={item.path}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  backgroundColor: active ? 'rgba(38, 61, 50, 0.08)' : 'transparent',
                }}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active ? 600 : 500,
                    color: active ? brandColors.olive : brandColors.charcoal,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Box sx={{ mt: 3 }}>
          <Button
            component={RouterLink}
            to="/menu"
            onClick={() => setDrawerOpen(false)}
            variant="contained"
            color="primary"
            fullWidth
            startIcon={<RestaurantMenuIcon />}
          >
            Order Now
          </Button>
        </Box>
      </Drawer>

      {/* Quick Search Dialog */}
      <Dialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3, backgroundColor: brandColors.ivory },
        }}
      >
        <DialogContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Search Healthy Menu</Typography>
            <IconButton aria-label="Close search" size="small" onClick={() => setSearchOpen(false)}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
          <Box component="form" onSubmit={handleSearchSubmit}>
            <TextField
              autoFocus
              fullWidth
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Try Berry Blast Bowl, Avocado Toast, Matcha, Quinoa..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: brandColors.mutedText }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <Button type="submit" variant="contained" color="primary" size="small">
                      Search
                    </Button>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Navbar;
