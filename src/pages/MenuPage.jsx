import React, { useMemo, useState } from 'react';
import {
  Box,
  Chip,
  Container,
  Grid,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Typography,
} from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import FoodCard from '../components/menu/FoodCard';
import FoodDetails from '../components/menu/FoodDetails';
import FilterPanel from '../components/menu/FilterPanel';
import EmptyState from '../components/common/EmptyState';
import { useCart } from '../hooks/useCart';
import { brandColors } from '../theme/theme';

const MenuPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();

  const rawCategory = searchParams.get('category') || 'All';
  const selectedCategory = MENU_CATEGORIES.includes(rawCategory) ? rawCategory : 'All';
  const searchQuery = searchParams.get('search') || '';

  const [dietFilter, setDietFilter] = useState('all');
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [onlyHighProtein, setOnlyHighProtein] = useState(false);
  const [onlyLowCalorie, setOnlyLowCalorie] = useState(false);
  const [onlyBestseller, setOnlyBestseller] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const updateParam = (key, value, defaultValue) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value || value === defaultValue) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    MENU_CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = MENU_ITEMS.filter((item) => item.category === cat).length;
    });
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietFilter === 'veg' && !item.isVeg) return false;
      if (dietFilter === 'non-veg' && item.isVeg) return false;
      if (onlyVegan && !item.isVegan) return false;
      if (onlyHighProtein && item.protein < 15) return false;
      if (onlyLowCalorie && item.calories > 250) return false;
      if (onlyBestseller && !item.bestseller) return false;

      if (q) {
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchCat = item.category.toLowerCase().includes(q);
        const matchIng = item.ingredients?.some((ing) => ing.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchCat && !matchIng) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'protein-desc') return [...list].sort((a, b) => b.protein - a.protein);
    if (sortBy === 'cal-asc') return [...list].sort((a, b) => a.calories - b.calories);

    return list;
  }, [
    selectedCategory,
    dietFilter,
    onlyVegan,
    onlyHighProtein,
    onlyLowCalorie,
    onlyBestseller,
    searchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    dietFilter !== 'all' ||
    onlyVegan ||
    onlyHighProtein ||
    onlyLowCalorie ||
    onlyBestseller ||
    searchQuery.trim() !== '' ||
    sortBy !== 'recommended';

  const handleResetFilters = () => {
    setDietFilter('all');
    setOnlyVegan(false);
    setOnlyHighProtein(false);
    setOnlyLowCalorie(false);
    setOnlyBestseller(false);
    setSortBy('recommended');
    setSearchParams({}, { replace: true });
  };

  return (
    <Box sx={{ backgroundColor: brandColors.ivory, minHeight: '80vh', py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: { xs: 3, md: 4.5 } }}>
          <Typography variant="overline" sx={{ color: brandColors.terracotta, display: 'block', mb: 1 }}>
            Healthy Cafe Kitchen
          </Typography>
          <Typography
            variant="h1"
            sx={{ fontSize: { xs: '2.1rem', sm: '2.75rem', md: '3.2rem' }, mb: 1.5 }}
          >
            Fresh &amp; Healthy Menu
          </Typography>
          <Typography variant="body1" sx={{ color: brandColors.mutedText, maxWidth: 680 }}>
            Discover nourishing meals, refreshing drinks and delicious everyday favourites.
            Calorie and protein figures are approximate estimates.
          </Typography>
        </Box>

        {/* Mobile / Tablet Horizontally Scrollable Category Chips */}
        <Box
          className="no-scrollbar"
          sx={{
            display: { xs: 'flex', md: 'none' },
            gap: 1,
            width: '100%',
            minWidth: 0,
            overflowX: 'auto',
            pb: 2,
            mb: 1,
          }}
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Chip
                key={category}
                label={`${category} (${categoryCounts[category]})`}
                clickable
                onClick={() => updateParam('category', category, 'All')}
                sx={{
                  flexShrink: 0,
                  backgroundColor: active ? brandColors.olive : brandColors.white,
                  color: active ? brandColors.white : brandColors.charcoal,
                  border: `1px solid ${active ? brandColors.olive : brandColors.border}`,
                  fontWeight: active ? 600 : 500,
                }}
              />
            );
          })}
        </Box>

        <Grid container spacing={3.5} alignItems="flex-start">
          {/* Desktop Sticky Category Sidebar */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Paper
              elevation={0}
              sx={{
                position: 'sticky',
                top: 96,
                p: 2,
                borderRadius: 3,
                border: `1px solid ${brandColors.border}`,
                backgroundColor: brandColors.white,
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 700,
                  px: 1.5,
                  py: 1,
                  color: brandColors.charcoal,
                }}
              >
                Categories
              </Typography>
              <List disablePadding>
                {MENU_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <ListItemButton
                      key={category}
                      selected={active}
                      onClick={() => updateParam('category', category, 'All')}
                      sx={{
                        borderRadius: 2,
                        mb: 0.35,
                        py: 0.9,
                        px: 1.5,
                        '&.Mui-selected': {
                          backgroundColor: brandColors.olive,
                          color: brandColors.white,
                          '&:hover': { backgroundColor: brandColors.oliveDark },
                        },
                      }}
                    >
                      <ListItemText
                        primary={category}
                        primaryTypographyProps={{
                          fontSize: '0.88rem',
                          fontWeight: active ? 600 : 500,
                        }}
                      />
                      <Typography variant="caption" sx={{ ml: 1, opacity: active ? 0.9 : 0.65, fontWeight: 600 }}>
                        {categoryCounts[category]}
                      </Typography>
                    </ListItemButton>
                  );
                })}
              </List>
            </Paper>
          </Grid>

          {/* Product Grid */}
          <Grid size={{ xs: 12, md: 9 }} sx={{ minWidth: 0 }}>
            <FilterPanel
              searchQuery={searchQuery}
              onSearchChange={(val) => updateParam('search', val, '')}
              dietFilter={dietFilter}
              onDietChange={setDietFilter}
              onlyVegan={onlyVegan}
              onToggleVegan={() => setOnlyVegan((v) => !v)}
              onlyHighProtein={onlyHighProtein}
              onToggleHighProtein={() => setOnlyHighProtein((v) => !v)}
              onlyLowCalorie={onlyLowCalorie}
              onToggleLowCalorie={() => setOnlyLowCalorie((v) => !v)}
              onlyBestseller={onlyBestseller}
              onToggleBestseller={() => setOnlyBestseller((v) => !v)}
              sortBy={sortBy}
              onSortChange={setSortBy}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={handleResetFilters}
            />

            <Box sx={{ mb: 2.5 }}>
              <Typography variant="body2" sx={{ color: brandColors.mutedText }}>
                Showing <strong>{filteredProducts.length}</strong>{' '}
                {filteredProducts.length === 1 ? 'item' : 'items'}
                {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              </Typography>
            </Box>

            {filteredProducts.length === 0 ? (
              <EmptyState
                title="No matching healthy dishes"
                description="Try clearing your search or nutrition filters to view our full 52-item menu."
                actionLabel="Reset All Filters"
                onAction={handleResetFilters}
              />
            ) : (
              <Grid container spacing={2.5}>
                {filteredProducts.map((product) => (
                  <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <FoodCard
                      product={product}
                      onSelectProduct={setSelectedProduct}
                      onAddToCart={addToCart}
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>

      <FoodDetails
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
    </Box>
  );
};

export default MenuPage;
