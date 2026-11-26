import React from 'react';
import { Box, Button, Container, Grid } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import FoodCard from '../menu/FoodCard';
import { MENU_ITEMS } from '../../data/menuData';
import { CUSTOMER_FAVOURITE_IDS } from '../../data/cafeData';
import { brandColors } from '../../theme/theme';

const BestsellersSection = ({ onSelectProduct, onAddToCart }) => {
  const featured = CUSTOMER_FAVOURITE_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id)
  ).filter(Boolean);

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        backgroundColor: brandColors.white,
        borderTop: `1px solid ${brandColors.border}`,
        borderBottom: `1px solid ${brandColors.border}`,
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          overline="Bestsellers"
          title="Customer Favourites"
          subtitle="Delicious choices that make healthy eating enjoyable."
        />

        <Grid container spacing={3}>
          {featured.map((product) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <FoodCard
                product={product}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 5 }}>
          <Button
            component={RouterLink}
            to="/menu"
            variant="outlined"
            color="primary"
            size="large"
            endIcon={<ArrowForwardIcon />}
          >
            View Full Menu
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default BestsellersSection;
