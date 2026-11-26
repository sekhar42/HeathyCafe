import React from 'react';
import {
  Box,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import VegNonVegBadge from '../common/VegNonVegBadge';
import ImageWithFallback from '../common/ImageWithFallback';
import { formatINR } from '../../utils/formatCurrency';
import { brandColors } from '../../theme/theme';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: `1px solid ${brandColors.border}`,
        backgroundColor: brandColors.white,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2.5,
        alignItems: { xs: 'stretch', sm: 'center' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: '100%', sm: 112 },
          height: { xs: 160, sm: 88 },
          borderRadius: 2,
          overflow: 'hidden',
          flexShrink: 0,
          border: `1px solid ${brandColors.border}`,
        }}
      >
        <Box sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            fallbackTitle={item.name}
          />
        </Box>
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
          <VegNonVegBadge isVeg={item.isVeg} size={15} />
          <Typography variant="h6" sx={{ fontSize: '1.05rem', fontWeight: 600 }}>
            {item.name}
          </Typography>
        </Box>

        <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: 1 }}>
          {formatINR(item.unitPrice)} each • ~{item.calories} kcal • ~{item.protein}g protein
        </Typography>

        {item.customizations?.length > 0 && (
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {item.customizations.map((opt) => (
              <Chip
                key={opt.label}
                label={opt.price > 0 ? `${opt.label} (+${formatINR(opt.price)})` : opt.label}
                size="small"
                sx={{
                  backgroundColor: brandColors.ivory,
                  border: `1px solid ${brandColors.border}`,
                  fontSize: '0.74rem',
                  height: 24,
                }}
              />
            ))}
          </Stack>
        )}
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          flexShrink: 0,
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            border: `1px solid ${brandColors.border}`,
            borderRadius: 2,
            backgroundColor: brandColors.ivory,
          }}
        >
          <IconButton
            aria-label={`Decrease quantity of ${item.name}`}
            size="small"
            onClick={() => onUpdateQuantity(item.cartKey, -1)}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Typography sx={{ px: 1.5, fontWeight: 600, minWidth: 28, textAlign: 'center' }}>
            {item.quantity}
          </Typography>
          <IconButton
            aria-label={`Increase quantity of ${item.name}`}
            size="small"
            onClick={() => onUpdateQuantity(item.cartKey, 1)}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>

        <Typography variant="subtitle1" sx={{ fontWeight: 700, minWidth: 74, textAlign: 'right' }}>
          {formatINR(item.unitPrice * item.quantity)}
        </Typography>

        <IconButton
          aria-label={`Remove ${item.name} from bag`}
          onClick={() => onRemove(item.cartKey)}
          sx={{ color: brandColors.mutedText, '&:hover': { color: brandColors.nonVegRed } }}
        >
          <DeleteOutlineIcon />
        </IconButton>
      </Box>
    </Paper>
  );
};

export default CartItem;
