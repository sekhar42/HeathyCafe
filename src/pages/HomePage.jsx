import React, { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import CategoryShowcase from '../components/home/CategoryShowcase';
import BestsellersSection from '../components/home/BestsellersSection';
import AboutSection from '../components/home/AboutSection';
import ReservationBanner from '../components/home/ReservationBanner';
import FoodDetails from '../components/menu/FoodDetails';
import { useCart } from '../hooks/useCart';

const HomePage = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <HeroSection />
      <CategoryShowcase />
      <BestsellersSection
        onSelectProduct={setSelectedProduct}
        onAddToCart={addToCart}
      />
      <AboutSection />
      <ReservationBanner />

      <FoodDetails
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
    </>
  );
};

export default HomePage;
