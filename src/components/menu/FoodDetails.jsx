import React, { useState } from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogContent,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import VegNonVegBadge from '../common/VegNonVegBadge';
import ImageWithFallback from '../common/ImageWithFallback';
import { formatINR } from '../../utils/formatCurrency';
import { brandColors } from '../../theme/theme';

const FoodDetailsContent = ({ product, onClose, onAddToCart }) => {
  const primaryOptions = (product.customizations || []).filter(
    (c) => c.group !== 'Add-ons'
  );
  const addOnOptions = (product.customizations || []).filter(
    (c) => c.group === 'Add-ons'
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedPrimary, setSelectedPrimary] = useState(
    primaryOptions.length > 0 ? primaryOptions[0].label : ''
  );
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const chosenPrimaryObj = primaryOptions.find((o) => o.label === selectedPrimary);
  const chosenAddOnObjs = addOnOptions.filter((o) => selectedAddOns.includes(o.label));
  const combinedCustomizations = [
    ...(chosenPrimaryObj ? [chosenPrimaryObj] : []),
    ...chosenAddOnObjs,
  ];

  const customizationTotal = combinedCustomizations.reduce(
    (sum, item) => sum + (Number(item.price) || 0),
    0
  );
  const unitPrice = product.price + customizationTotal;
  const totalPrice = unitPrice * quantity;

  const handleToggleAddOn = (label) => {
    setSelectedAddOns((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSubmit = () => {
    onAddToCart(product, quantity, combinedCustomizations);
    onClose();
  };

  return (
    <Grid container>
      {/* Left Image */}
      <Grid size={{ xs: 12, md: 5.5 }}>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: { xs: 250, sm: 320, md: '100%' },
            minHeight: { md: 430 },
          }}
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
          />
        </Box>
      </Grid>

      {/* Right Info */}
      <Grid size={{ xs: 12, md: 6.5 }}>
        <Box sx={{ p: { xs: 2.5, sm: 3.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <VegNonVegBadge isVeg={product.isVeg} size={17} />
            <Typography variant="overline" sx={{ color: brandColors.terracotta, fontSize: '0.7rem' }}>
              {product.category}
            </Typography>
          </Stack>

          <Typography variant="h4" sx={{ fontSize: { xs: '1.5rem', sm: '1.85rem' }, mb: 1 }}>
            {product.name}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            useFlexGap
            sx={{ flexWrap: 'wrap', mb: 2 }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: brandColors.olive, mr: 1 }}>
              {formatINR(unitPrice)}
            </Typography>
            <Chip
              label={`Est. ${product.calories} kcal`}
              size="small"
              sx={{ backgroundColor: brandColors.ivory, border: `1px solid ${brandColors.border}` }}
            />
            <Chip
              label={`Est. ${product.protein}g protein`}
              size="small"
              sx={{ backgroundColor: 'rgba(38, 61, 50, 0.08)', color: brandColors.olive, fontWeight: 600 }}
            />
          </Stack>

          <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: 2 }}>
            {product.description}
          </Typography>

          {/* Dietary Labels */}
          {product.dietaryLabels?.length > 0 && (
            <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap', mb: 2 }}>
              {product.dietaryLabels.map((lbl) => (
                <Chip
                  key={lbl}
                  label={lbl}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(183, 121, 80, 0.14)',
                    color: brandColors.terracottaDark,
                    fontWeight: 600,
                    fontSize: '0.74rem',
                  }}
                />
              ))}
            </Stack>
          )}

          {/* Ingredients */}
          {product.ingredients?.length > 0 && (
            <Box sx={{ mb: 2.25 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.75 }}>
                Ingredients
              </Typography>
              <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
                {product.ingredients.map((ing) => (
                  <Chip
                    key={ing}
                    label={ing}
                    size="small"
                    variant="outlined"
                    sx={{
                      borderColor: brandColors.border,
                      backgroundColor: brandColors.ivory,
                      fontSize: '0.75rem',
                    }}
                  />
                ))}
              </Stack>
            </Box>
          )}

          {/* Primary Options */}
          {primaryOptions.length > 0 && (
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                {primaryOptions[0].group || 'Preparation Option'}
              </Typography>
              <RadioGroup
                value={selectedPrimary}
                onChange={(e) => setSelectedPrimary(e.target.value)}
              >
                {primaryOptions.map((opt) => (
                  <FormControlLabel
                    key={opt.label}
                    value={opt.label}
                    control={<Radio size="small" color="primary" />}
                    label={
                      <Typography variant="body2">
                        {opt.label}
                        {opt.price > 0 ? ` (+${formatINR(opt.price)})` : ''}
                      </Typography>
                    }
                  />
                ))}
              </RadioGroup>
            </Box>
          )}

          {/* Add-on Checkboxes */}
          {addOnOptions.length > 0 && (
            <Box sx={{ mb: 1.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Optional Add-ons
              </Typography>
              <Stack>
                {addOnOptions.map((opt) => (
                  <FormControlLabel
                    key={opt.label}
                    control={
                      <Checkbox
                        size="small"
                        color="primary"
                        checked={selectedAddOns.includes(opt.label)}
                        onChange={() => handleToggleAddOn(opt.label)}
                      />
                    }
                    label={
                      <Typography variant="body2">
                        {opt.label}
                        {opt.price > 0 ? ` (+${formatINR(opt.price)})` : ''}
                      </Typography>
                    }
                  />
                ))}
              </Stack>
            </Box>
          )}

          <Typography variant="caption" sx={{ color: brandColors.mutedText, mb: 2 }}>
            * Nutrition values are approximate kitchen estimates, not medical guarantees.
          </Typography>

          <Divider sx={{ borderColor: brandColors.border, mt: 'auto', mb: 2 }} />

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              flexWrap: 'wrap',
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
                aria-label="Decrease quantity"
                size="small"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
              <Typography sx={{ px: 2, fontWeight: 600 }}>{quantity}</Typography>
              <IconButton
                aria-label="Increase quantity"
                size="small"
                onClick={() => setQuantity((q) => q + 1)}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Box>

            <Button
              variant="contained"
              color="primary"
              size="large"
              disabled={!product.available}
              startIcon={<AddShoppingCartIcon />}
              onClick={handleSubmit}
              sx={{ flexGrow: 1, minWidth: 190 }}
            >
              Add to Cart • {formatINR(totalPrice)}
            </Button>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

const FoodDetails = ({ product, open, onClose, onAddToCart }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
          border: `1px solid ${brandColors.border}`,
        },
      }}
    >
      <IconButton
        aria-label="Close product details"
        onClick={onClose}
        sx={{
          position: 'absolute',
          right: 12,
          top: 12,
          zIndex: 2,
          backgroundColor: 'rgba(255,255,255,0.9)',
          '&:hover': { backgroundColor: brandColors.white },
        }}
      >
        <CloseIcon />
      </IconButton>

      <DialogContent sx={{ p: 0 }}>
        {product && (
          <FoodDetailsContent
            key={product.id}
            product={product}
            onClose={onClose}
            onAddToCart={onAddToCart}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};

export default FoodDetails;
