import React from 'react';
import { Box, Card, CardActionArea, Typography } from '@mui/material';
import ImageWithFallback from '../common/ImageWithFallback';
import { brandColors } from '../../theme/theme';

const CategoryCard = ({ category, onClick }) => {
  return (
    <Card
      elevation={0}
      sx={{
        width: '100%',
        overflow: 'hidden',
        borderRadius: 3,
        border: `1px solid ${brandColors.border}`,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 10px 26px rgba(38, 61, 50, 0.1)',
          '& .category-img': {
            transform: 'scale(1.06)',
          },
        },
      }}
    >
      <CardActionArea onClick={() => onClick(category)} sx={{ display: 'block', width: '100%' }}>
        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', overflow: 'hidden' }}>
          <Box
            className="category-img"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              transition: 'transform 0.45s ease',
            }}
          >
            <ImageWithFallback
              src={category.image}
              alt={category.name}
              fallbackTitle={category.name}
            />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(24,30,26,0.04) 35%, rgba(20,28,23,0.78) 100%)',
              display: 'flex',
              alignItems: 'flex-end',
              p: { xs: 1.75, sm: 2.25 },
            }}
          >
            <Typography
              variant="h6"
              sx={{
                color: brandColors.white,
                fontSize: { xs: '0.96rem', sm: '1.1rem' },
                fontWeight: 600,
                lineHeight: 1.25,
              }}
            >
              {category.name}
            </Typography>
          </Box>
        </Box>
      </CardActionArea>
    </Card>
  );
};

export default CategoryCard;
