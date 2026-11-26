import React from 'react';
import { Box, Divider, Paper, Stack, Typography } from '@mui/material';
import { CAFE_CONFIG } from '../../data/cafeData';
import { formatINR } from '../../utils/formatCurrency';
import { brandColors } from '../../theme/theme';

const OrderSummary = ({
  subtotal,
  tax,
  deliveryFee,
  fulfillmentMethod = 'delivery',
  qualifiesFreeDelivery,
  items = [],
  showItems = false,
  actionSlot,
}) => {
  const isDelivery = fulfillmentMethod === 'delivery';
  const effectiveDelivery = isDelivery ? deliveryFee : 0;
  const grandTotal = subtotal + tax + effectiveDelivery;

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 3.5 },
        borderRadius: 3,
        border: `1px solid ${brandColors.border}`,
        backgroundColor: brandColors.white,
        position: 'sticky',
        top: 96,
      }}
    >
      <Typography variant="h5" sx={{ mb: 2.5 }}>
        Order Summary
      </Typography>

      {showItems && items.length > 0 && (
        <>
          <Stack spacing={1.25} sx={{ mb: 2.5 }}>
            {items.map((item) => (
              <Box
                key={item.cartKey}
                sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}
              >
                <Typography variant="body2" sx={{ color: brandColors.charcoal }}>
                  {item.quantity} × {item.name}
                  {item.customizations?.length > 0 && (
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{ display: 'block', color: brandColors.mutedText }}
                    >
                      {item.customizations.map((c) => c.label).join(', ')}
                    </Typography>
                  )}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, flexShrink: 0 }}>
                  {formatINR(item.unitPrice * item.quantity)}
                </Typography>
              </Box>
            ))}
          </Stack>
          <Divider sx={{ borderColor: brandColors.border, mb: 2 }} />
        </>
      )}

      <Stack spacing={1.5}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
            Subtotal
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {formatINR(subtotal)}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
            Configured GST ({Math.round(CAFE_CONFIG.taxRate * 100)}%)
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {formatINR(tax)}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
            {isDelivery ? 'Delivery Charges' : 'Takeaway Packaging'}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: effectiveDelivery === 0 ? brandColors.vegGreen : brandColors.charcoal,
            }}
          >
            {effectiveDelivery === 0 ? 'Free' : formatINR(effectiveDelivery)}
          </Typography>
        </Box>

        {isDelivery && !qualifiesFreeDelivery && subtotal > 0 && (
          <Typography
            variant="caption"
            sx={{
              color: brandColors.terracottaDark,
              backgroundColor: 'rgba(183, 121, 80, 0.1)',
              p: 1,
              borderRadius: 2,
            }}
          >
            Add {formatINR(CAFE_CONFIG.freeDeliveryThreshold - subtotal)} more for free
            home delivery (orders ₹{CAFE_CONFIG.freeDeliveryThreshold}+).
          </Typography>
        )}

        <Divider sx={{ borderColor: brandColors.border, my: 1 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Total Amount
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, color: brandColors.olive }}>
            {formatINR(grandTotal)}
          </Typography>
        </Box>
      </Stack>

      {actionSlot && <Box sx={{ mt: 3 }}>{actionSlot}</Box>}
    </Paper>
  );
};

export default OrderSummary;
