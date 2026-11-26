import React from 'react';
import { Box, Container, Grid } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import CategoryCard from '../menu/CategoryCard';
import { HOME_CATEGORIES } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const CategoryShowcase = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (cat) => {
    navigate(`/menu?category=${encodeURIComponent(cat.category)}`);
  };

  return (
    <Box component="section" sx={{ py: { xs: 7, md: 10 }, backgroundColor: brandColors.ivory }}>
      <Container maxWidth="lg">
        <SectionHeading
          overline="Everyday Nourishment"
          title="Explore Our Menu"
          subtitle="Fresh ingredients. Delicious combinations. Better everyday choices."
        />

        <Grid container spacing={{ xs: 2, sm: 2.5 }}>
          {HOME_CATEGORIES.map((category) => (
            <Grid key={category.id} size={{ xs: 6, sm: 3, md: 3 }}>
              <CategoryCard category={category} onClick={handleCategoryClick} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default CategoryShowcase;
