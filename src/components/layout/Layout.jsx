import React, { useEffect } from 'react';
import { Alert, Box, Snackbar } from '@mui/material';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { useCart } from '../../hooks/useCart';

const Layout = ({ children }) => {
  const { pathname } = useLocation();
  const { toast, closeToast } = useCart();
  const isHomePage = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Navbar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          pt: isHomePage ? 0 : { xs: '68px', md: '78px' },
        }}
      >
        {children}
      </Box>
      <Footer />

      <Snackbar
        open={toast.open}
        autoHideDuration={2600}
        onClose={closeToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={closeToast}
          severity={toast.severity}
          variant="filled"
          sx={{
            borderRadius: 2,
            backgroundColor: '#263D32',
            color: '#FFFFFF',
          }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Layout;
