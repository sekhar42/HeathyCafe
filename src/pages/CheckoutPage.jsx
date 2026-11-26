import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../hooks/useCart';
import { CAFE_CONFIG } from '../data/cafeData';
import { saveDemoOrder } from '../utils/storage';
import { brandColors } from '../theme/theme';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    tax,
    deliveryFee,
    qualifiesFreeDelivery,
    totalWithDelivery,
    totalTakeaway,
    clearCart,
  } = useCart();

  const [fulfillmentMethod, setFulfillmentMethod] = useState('delivery');
  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    pincode: '',
    landmark: '',
    instructions: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '78vh', py: 8 }}>
        <Container maxWidth="md">
          <EmptyState
            title="Your Bag is Empty"
            description="Add healthy dishes to your bag before proceeding to the demonstration checkout."
            actionLabel="Browse Menu"
            onAction={() => navigate('/menu')}
          />
        </Container>
      </Box>
    );
  }

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!/^[6-9]\d{9}$/.test(formData.mobile.trim())) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address';
    }
    if (fulfillmentMethod === 'delivery') {
      if (!formData.address.trim()) nextErrors.address = 'Delivery address is required';
      if (!formData.city.trim()) nextErrors.city = 'City is required';
      if (!/^\d{6}$/.test(formData.pincode.trim())) {
        nextErrors.pincode = 'Enter a valid 6-digit pincode';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const orderRef = `HC-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const isDelivery = fulfillmentMethod === 'delivery';
    const orderRecord = {
      orderRef,
      createdAt: new Date().toISOString(),
      fulfillmentMethod,
      items: items.map((i) => ({ ...i })),
      subtotal,
      tax,
      deliveryFee: isDelivery ? deliveryFee : 0,
      totalAmount: isDelivery ? totalWithDelivery : totalTakeaway,
      customer: {
        fullName: formData.fullName.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        ...(isDelivery
          ? {
              address: formData.address.trim(),
              city: formData.city.trim(),
              pincode: formData.pincode.trim(),
              landmark: formData.landmark.trim(),
              instructions: formData.instructions.trim(),
            }
          : {}),
      },
      isDemonstration: true,
    };

    saveDemoOrder(orderRecord);
    clearCart();
    navigate('/order-confirmation', { state: { order: orderRecord } });
  };

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '80vh', py: { xs: 4, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 3.5 }}>
          <Button
            component={RouterLink}
            to="/cart"
            variant="text"
            color="primary"
            startIcon={<ArrowBackIcon />}
            sx={{ mb: 1, pl: 0 }}
          >
            Back to Bag
          </Button>
          <Typography variant="h1" sx={{ fontSize: { xs: '2rem', sm: '2.6rem' }, mb: 1 }}>
            Demonstration Checkout
          </Typography>
          <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
            Simulated order checkout for Healthy Cafe. No real payment or live dispatch is performed.
          </Typography>
        </Box>

        <Alert
          severity="info"
          sx={{
            mb: 4,
            borderRadius: 2.5,
            border: `1px solid ${brandColors.border}`,
            backgroundColor: brandColors.white,
            color: brandColors.charcoal,
          }}
        >
          <strong>Demonstration Mode:</strong> Orders are stored locally in your browser&apos;s{' '}
          <code>localStorage</code> and are not sent to a live cafe kitchen.
        </Alert>

        <Grid container spacing={4} alignItems="flex-start">
          <Grid size={{ xs: 12, md: 7.5 }} sx={{ minWidth: 0 }}>
            <Paper
              component="form"
              onSubmit={handleSubmit}
              noValidate
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 4 },
                borderRadius: 3,
                border: `1px solid ${brandColors.border}`,
                backgroundColor: brandColors.white,
              }}
            >
              <Typography variant="h6" sx={{ mb: 1.5 }}>
                1. Choose Order Method
              </Typography>
              <ToggleButtonGroup
                value={fulfillmentMethod}
                exclusive
                onChange={(_, val) => {
                  if (val) setFulfillmentMethod(val);
                }}
                fullWidth
                sx={{ mb: 3.5 }}
              >
                <ToggleButton
                  value="delivery"
                  sx={{
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&.Mui-selected': {
                      backgroundColor: brandColors.olive,
                      color: brandColors.white,
                      '&:hover': { backgroundColor: brandColors.oliveDark },
                    },
                  }}
                >
                  <LocalShippingOutlinedIcon sx={{ mr: 1 }} />
                  Home Delivery
                </ToggleButton>

                <ToggleButton
                  value="takeaway"
                  sx={{
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    '&.Mui-selected': {
                      backgroundColor: brandColors.olive,
                      color: brandColors.white,
                      '&:hover': { backgroundColor: brandColors.oliveDark },
                    },
                  }}
                >
                  <StorefrontOutlinedIcon sx={{ mr: 1 }} />
                  Takeaway
                </ToggleButton>
              </ToggleButtonGroup>

              <Typography variant="h6" sx={{ mb: 2 }}>
                2. Customer Details
              </Typography>
              <Grid container spacing={2} sx={{ mb: 3.5 }}>
                <Grid size={{ xs: 12 }}>
                  <TextField
                    required
                    fullWidth
                    label="Full Name"
                    value={formData.fullName}
                    onChange={handleChange('fullName')}
                    error={Boolean(errors.fullName)}
                    helperText={errors.fullName}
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
                    label="Email Address"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange('email')}
                    error={Boolean(errors.email)}
                    helperText={errors.email}
                  />
                </Grid>
              </Grid>

              {fulfillmentMethod === 'delivery' ? (
                <>
                  <Typography variant="h6" sx={{ mb: 2 }}>
                    3. Delivery Details
                  </Typography>
                  <Grid container spacing={2} sx={{ mb: 3.5 }}>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        required
                        fullWidth
                        label="Address"
                        value={formData.address}
                        onChange={handleChange('address')}
                        error={Boolean(errors.address)}
                        helperText={errors.address}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        required
                        fullWidth
                        label="City"
                        value={formData.city}
                        onChange={handleChange('city')}
                        error={Boolean(errors.city)}
                        helperText={errors.city}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        required
                        fullWidth
                        label="Pincode"
                        placeholder="6-digit pincode"
                        value={formData.pincode}
                        onChange={handleChange('pincode')}
                        error={Boolean(errors.pincode)}
                        helperText={errors.pincode}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Landmark (Optional)"
                        value={formData.landmark}
                        onChange={handleChange('landmark')}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        label="Delivery Instructions (Optional)"
                        value={formData.instructions}
                        onChange={handleChange('instructions')}
                      />
                    </Grid>
                  </Grid>
                </>
              ) : (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    mb: 3.5,
                    borderRadius: 2.5,
                    backgroundColor: brandColors.ivory,
                    border: `1px solid ${brandColors.border}`,
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.75 }}>
                    Sample Takeaway Pickup Info
                  </Typography>
                  <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: 1 }}>
                    Pickup Counter: {CAFE_CONFIG.name} — {CAFE_CONFIG.contact.addressPlaceholder}
                  </Typography>
                  <Typography variant="caption" sx={{ color: brandColors.olive, fontWeight: 600 }}>
                    Sample Readiness Estimate: 15–25 minutes (Demonstration only)
                  </Typography>
                </Paper>
              )}

              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                fullWidth
                startIcon={<CheckCircleOutlineIcon />}
                sx={{ py: 1.5 }}
              >
                Place Order (Demonstration)
              </Button>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 4.5 }} sx={{ minWidth: 0 }}>
            <OrderSummary
              subtotal={subtotal}
              tax={tax}
              deliveryFee={deliveryFee}
              qualifiesFreeDelivery={qualifiesFreeDelivery}
              fulfillmentMethod={fulfillmentMethod}
              items={items}
              showItems
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default CheckoutPage;
