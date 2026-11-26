import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { brandColors } from '../../theme/theme';

const ImageWithFallback = ({
  src,
  alt,
  sx = {},
  objectFit = 'cover',
  fallbackTitle,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <Box
        role="img"
        aria-label={alt || fallbackTitle || 'Healthy Cafe dish'}
        sx={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          backgroundColor: brandColors.sand,
          color: brandColors.olive,
          p: 2,
          textAlign: 'center',
          ...sx,
        }}
      >
        <RestaurantIcon sx={{ fontSize: 32, opacity: 0.7 }} />
        <Typography variant="caption" sx={{ fontWeight: 600, opacity: 0.85 }}>
          {fallbackTitle || alt || 'Healthy Cafe'}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      sx={{
        width: '100%',
        height: '100%',
        objectFit,
        display: 'block',
        ...sx,
      }}
      {...rest}
    />
  );
};

export default ImageWithFallback;
