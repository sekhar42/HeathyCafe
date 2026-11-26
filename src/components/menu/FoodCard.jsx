import React from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VegNonVegBadge from '../common/VegNonVegBadge';
import ImageWithFallback from '../common/ImageWithFallback';
import { formatINR } from '../../utils/formatCurrency';
import { brandColors } from '../../theme/theme';

const FoodCard = ({ product, onSelectProduct, onAddToCart }) => {
  const handleQuickAdd = (e) => {
    e.stopPropagation();
    const defaults = product.customizations?.length
      ? [product.customizations[0]]
      : [];
    onAddToCart(product, 1, defaults);
  };

  return (
    <Card
      elevation={0}
      onClick={() => onSelectProduct(product)}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        overflow: 'hidden',
        backgroundColor: brandColors.white,
        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 10px 28px rgba(38, 61, 50, 0.08)',
          borderColor: brandColors.sand,
          '& .dish-img': {
            transform: 'scale(1.04)',
          },
        },
      }}
    >
      {/* Product Photo */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          aspectRatio: '4 / 3',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        <Box
          className="dish-img"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            transition: 'transform 0.4s ease',
          }}
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
          />
        </Box>

        {product.bestseller && (
          <Chip
            label="Customer Favourite"
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              backgroundColor: brandColors.terracotta,
              color: brandColors.white,
              fontSize: '0.7rem',
              height: 24,
              fontWeight: 600,
            }}
          />
        )}
      </Box>

      {/* Body */}
      <CardContent
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          p: 2.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <VegNonVegBadge isVeg={product.isVeg} size={16} />
          <Typography
            variant="h6"
            sx={{
              fontSize: '1.08rem',
              fontWeight: 600,
              color: brandColors.charcoal,
              lineHeight: 1.3,
            }}
          >
            {product.name}
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{
            color: brandColors.mutedText,
            fontSize: '0.875rem',
            mb: 2,
            flexGrow: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {product.description}
        </Typography>

        {/* Estimated Macros Row */}
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2 }}>
          <Chip
            label={`~${product.calories} kcal`}
            size="small"
            sx={{
              backgroundColor: brandColors.ivory,
              border: `1px solid ${brandColors.border}`,
              fontSize: '0.74rem',
              height: 24,
              fontWeight: 500,
            }}
          />
          <Chip
            label={`~${product.protein}g protein`}
            size="small"
            sx={{
              backgroundColor: 'rgba(38, 61, 50, 0.08)',
              color: brandColors.olive,
              fontSize: '0.74rem',
              height: 24,
              fontWeight: 600,
            }}
          />
        </Stack>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pt: 1.5,
            borderTop: `1px solid ${brandColors.border}`,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, fontSize: '1.05rem', color: brandColors.charcoal }}
          >
            {formatINR(product.price)}
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="small"
            disabled={!product.available}
            startIcon={<AddShoppingCartIcon sx={{ fontSize: 16 }} />}
            onClick={handleQuickAdd}
            sx={{ px: 1.8, py: 0.75, fontSize: '0.82rem' }}
          >
            {product.available ? 'Add to Cart' : 'Unavailable'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default FoodCard;
