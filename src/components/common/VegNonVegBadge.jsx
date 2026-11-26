import React from 'react';
import { Box, Tooltip } from '@mui/material';
import { brandColors } from '../../theme/theme';

const VegNonVegBadge = ({ isVeg, size = 16 }) => {
  const color = isVeg ? brandColors.vegGreen : brandColors.nonVegRed;
  const label = isVeg ? 'Vegetarian' : 'Non-Vegetarian';

  return (
    <Tooltip title={label} arrow>
      <Box
        component="span"
        aria-label={label}
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: size,
          height: size,
          border: `1.5px solid ${color}`,
          borderRadius: '3px',
          backgroundColor: brandColors.white,
          flexShrink: 0,
        }}
      >
        {isVeg ? (
          <Box
            sx={{
              width: Math.round(size * 0.48),
              height: Math.round(size * 0.48),
              borderRadius: '50%',
              backgroundColor: color,
            }}
          />
        ) : (
          <Box
            sx={{
              width: 0,
              height: 0,
              borderLeft: `${Math.round(size * 0.28)}px solid transparent`,
              borderRight: `${Math.round(size * 0.28)}px solid transparent`,
              borderBottom: `${Math.round(size * 0.48)}px solid ${color}`,
            }}
          />
        )}
      </Box>
    </Tooltip>
  );
};

export default VegNonVegBadge;
