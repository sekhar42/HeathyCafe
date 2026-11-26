import React from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { brandColors } from '../../theme/theme';

const EmptyState = ({
  icon,
  title = 'Nothing found',
  description = 'Try adjusting your filters or explore our full menu.',
  actionLabel,
  onAction,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 4, sm: 6 },
        textAlign: 'center',
        border: `1px solid ${brandColors.border}`,
        borderRadius: 3,
        backgroundColor: brandColors.white,
        maxWidth: 520,
        mx: 'auto',
      }}
    >
      <Box
        sx={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          backgroundColor: brandColors.ivory,
          border: `1px solid ${brandColors.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2.5,
          color: brandColors.terracotta,
        }}
      >
        {icon || <RestaurantMenuIcon sx={{ fontSize: 30 }} />}
      </Box>
      <Typography variant="h5" sx={{ mb: 1, color: brandColors.charcoal }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: brandColors.mutedText, mb: actionLabel ? 3 : 0 }}>
        {description}
      </Typography>
      {actionLabel && onAction && (
        <Button variant="contained" color="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Paper>
  );
};

export default EmptyState;
