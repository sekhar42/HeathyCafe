import React from 'react';
import { Box, Typography } from '@mui/material';
import { brandColors } from '../../theme/theme';

const SectionHeading = ({
  overline,
  title,
  subtitle,
  align = 'center',
  light = false,
  sx = {},
}) => {
  return (
    <Box
      sx={{
        textAlign: align,
        maxWidth: align === 'center' ? 680 : '100%',
        mx: align === 'center' ? 'auto' : 0,
        mb: { xs: 4, md: 5 },
        ...sx,
      }}
    >
      {overline && (
        <Typography
          variant="overline"
          sx={{
            display: 'block',
            color: light ? brandColors.sand : brandColors.terracotta,
            mb: 1,
            fontSize: '0.75rem',
          }}
        >
          {overline}
        </Typography>
      )}
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: '1.85rem', sm: '2.25rem', md: '2.65rem' },
          color: light ? brandColors.white : brandColors.charcoal,
          mb: subtitle ? 1.5 : 0,
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: light ? 'rgba(255,255,255,0.82)' : brandColors.mutedText,
            fontSize: { xs: '0.95rem', md: '1.05rem' },
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default SectionHeading;
