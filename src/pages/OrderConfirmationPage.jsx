import React from 'react';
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
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import EmptyState from '../components/common/EmptyState';
import { loadDemoOrders } from '../utils/storage';
import { formatINR } from '../utils/formatCurrency';
import { brandColors } from '../theme/theme';

const OrderConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const recentOrders = loadDemoOrders();
  const order = location.state?.order || recentOrders[0];

  if (!order) {
    return (
      <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '78vh', py: 8 }}>
        <Container maxWidth="md">
          <EmptyState
            title="No Demonstration Order Found"
            description="Add items to your bag and complete the demonstration checkout to preview an order confirmation."
            actionLabel="Explore Menu"
            onAction={() => navigate('/menu')}
          />
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '80vh', py: { xs: 5, md: 8 } }}>
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            border: `1px solid ${brandColors.border}`,
            backgroundColor: brandColors.white,
          }}
        >
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                width: 68,
                height: 68,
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
              <CheckCircleOutlineIcon sx={{ fontSize: 38 }} />
            </Box>

            <Chip
              label="Demonstration Order Confirmation"
              size="small"
              sx={{
                backgroundColor: 'rgba(183, 121, 80, 0.14)',
                color: brandColors.terracottaDark,
                fontWeight: 600,
                mb: 1.5,
              }}
            />

            <Typography variant="h2" sx={{ fontSize: { xs: '1.85rem', sm: '2.35rem' }, mb: 1 }}>
              Thank You, {order.customer.fullName}
            </Typography>
            <Typography variant="body1" sx={{ color: brandColors.mutedText }}>
              Sample Reference: <strong>{order.orderRef}</strong>
            </Typography>
          </Box>

          <Alert
            severity="info"
            sx={{
              mb: 4,
              borderRadius: 2.5,
              backgroundColor: brandColors.ivory,
              border: `1px solid ${brandColors.border}`,
              color: brandColors.charcoal,
            }}
          >
            This is a frontend demonstration order saved in your browser&apos;s{' '}
            <code>localStorage</code>. No real cafe has received this order.
          </Alert>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="subtitle2" sx={{ color: brandColors.terracotta, mb: 1 }}>
                Delivery / Takeaway Method
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                {order.fulfillmentMethod === 'delivery' ? 'Home Delivery (Demo)' : 'Takeaway (Demo)'}
              </Typography>
              {order.fulfillmentMethod === 'delivery' && (
                <Typography variant="body2" sx={{ color: brandColors.mutedText, mt: 0.75 }}>
                  {order.customer.address}, {order.customer.city} — {order.customer.pincode}
                  {order.customer.landmark ? ` (Near ${order.customer.landmark})` : ''}
                </Typography>
              )}
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Typography variant="subtitle2" sx={{ color: brandColors.terracotta, mb: 1 }}>
                Customer Details
              </Typography>
              <Typography variant="body2">{order.customer.fullName}</Typography>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Mobile: {order.customer.mobile}
              </Typography>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Email: {order.customer.email}
              </Typography>
            </Grid>
          </Grid>

          <Divider sx={{ borderColor: brandColors.border, mb: 3 }} />

          <Typography variant="h6" sx={{ mb: 2 }}>
            Selected Products
          </Typography>

          <Stack spacing={1.5} sx={{ mb: 3 }}>
            {order.items.map((item) => (
              <Box
                key={item.cartKey}
                sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2 }}
              >
                <Box>
                  <Typography variant="body1" sx={{ fontWeight: 500 }}>
                    {item.quantity} × {item.name}
                  </Typography>
                  {item.customizations?.length > 0 && (
                    <Typography variant="caption" sx={{ color: brandColors.mutedText }}>
                      {item.customizations.map((c) => c.label).join(', ')}
                    </Typography>
                  )}
                </Box>
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                  {formatINR(item.unitPrice * item.quantity)}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Divider sx={{ borderColor: brandColors.border, mb: 2.5 }} />

          <Stack spacing={1} sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Subtotal
              </Typography>
              <Typography variant="body2">{formatINR(order.subtotal)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Configured GST
              </Typography>
              <Typography variant="body2">{formatINR(order.tax)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Delivery Charges
              </Typography>
              <Typography variant="body2">
                {order.deliveryFee === 0 ? 'Free' : formatINR(order.deliveryFee)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', pt: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Order Total
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 700, color: brandColors.olive }}>
                {formatINR(order.totalAmount)}
              </Typography>
            </Box>
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
            <Button
              component={RouterLink}
              to="/menu"
              variant="contained"
              color="primary"
              startIcon={<RestaurantMenuIcon />}
            >
              Order More
            </Button>
            <Button component={RouterLink} to="/" variant="outlined" color="primary">
              Back to Home
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default OrderConfirmationPage;
