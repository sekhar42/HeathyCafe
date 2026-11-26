import React from 'react';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import OrderSummary from '../components/cart/OrderSummary';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../hooks/useCart';
import { brandColors } from '../theme/theme';

const CartPage = () => {
  const navigate = useNavigate();
  const {
    items,
    totalItems,
    subtotal,
    tax,
    deliveryFee,
    qualifiesFreeDelivery,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '78vh', py: { xs: 4, md: 7 } }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1 }}>
            Your Order Bag
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2rem', sm: '2.6rem' }, mb: 1 }}>
            Shopping Bag
          </Typography>
          <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
            {totalItems > 0
              ? `You have ${totalItems} ${totalItems === 1 ? 'item' : 'items'} ready for checkout.`
              : 'Your bag is currently empty.'}
          </Typography>
        </Box>

        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBagOutlinedIcon sx={{ fontSize: 32 }} />}
            title="Your Bag is Empty"
            description="Explore our nourishing bowls, salads, smoothies, and coffee to build your meal."
            actionLabel="Explore Fresh Menu"
            onAction={() => navigate('/menu')}
          />
        ) : (
          <Grid container spacing={4} alignItems="flex-start">
            <Grid size={{ xs: 12, md: 8 }}>
              <Stack spacing={2}>
                {items.map((item) => (
                  <CartItem
                    key={item.cartKey}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </Stack>

              <Box
                sx={{
                  mt: 3,
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                <Button
                  component={RouterLink}
                  to="/menu"
                  variant="outlined"
                  color="primary"
                  startIcon={<ArrowBackIcon />}
                >
                  Continue Shopping
                </Button>

                <Button variant="text" color="secondary" onClick={clearCart}>
                  Clear Bag
                </Button>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <OrderSummary
                subtotal={subtotal}
                tax={tax}
                deliveryFee={deliveryFee}
                qualifiesFreeDelivery={qualifiesFreeDelivery}
                fulfillmentMethod="delivery"
                actionSlot={
                  <Stack spacing={1.5}>
                    <Button
                      component={RouterLink}
                      to="/checkout"
                      variant="contained"
                      color="primary"
                      size="large"
                      fullWidth
                      endIcon={<ArrowForwardIcon />}
                    >
                      Proceed to Checkout
                    </Button>
                    <Typography variant="caption" sx={{ color: brandColors.mutedText, textAlign: 'center' }}>
                      Home Delivery or Takeaway chosen on next step. Demonstration checkout only.
                    </Typography>
                  </Stack>
                }
              />
            </Grid>
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default CartPage;
