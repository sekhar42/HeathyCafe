import React from 'react';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from '@mui/material';
import FilterListOffIcon from '@mui/icons-material/FilterListOff';
import SearchBar from '../common/SearchBar';
import VegNonVegBadge from '../common/VegNonVegBadge';
import { brandColors } from '../../theme/theme';

const FilterPanel = ({
  searchQuery,
  onSearchChange,
  dietFilter,
  onDietChange,
  onlyVegan,
  onToggleVegan,
  onlyHighProtein,
  onToggleHighProtein,
  onlyLowCalorie,
  onToggleLowCalorie,
  onlyBestseller,
  onToggleBestseller,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onResetFilters,
}) => {
  return (
    <Box
      sx={{
        p: { xs: 2, sm: 2.5 },
        mb: 3,
        backgroundColor: brandColors.white,
        border: `1px solid ${brandColors.border}`,
        borderRadius: 3,
      }}
    >
      <Stack spacing={2}>
        {/* Search + Sort Row */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              placeholder="Search meals, smoothies, salads, or ingredients..."
              size="small"
            />
          </Box>

          <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 210 } }}>
            <InputLabel id="sort-by-label">Sort By</InputLabel>
            <Select
              labelId="sort-by-label"
              label="Sort By"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <MenuItem value="recommended">Recommended</MenuItem>
              <MenuItem value="price-asc">Price: Low to High</MenuItem>
              <MenuItem value="price-desc">Price: High to Low</MenuItem>
              <MenuItem value="protein-desc">Highest Protein</MenuItem>
              <MenuItem value="cal-asc">Lowest Calories</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {/* Diet + Nutrition Filter Chips */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
          }}
        >
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Chip
              label="All"
              clickable
              onClick={() => onDietChange('all')}
              sx={{
                backgroundColor: dietFilter === 'all' ? brandColors.olive : brandColors.white,
                color: dietFilter === 'all' ? brandColors.white : brandColors.charcoal,
                border: `1px solid ${dietFilter === 'all' ? brandColors.olive : brandColors.border}`,
              }}
            />

            <Chip
              icon={<VegNonVegBadge isVeg size={14} />}
              label="Vegetarian"
              clickable
              onClick={() => onDietChange(dietFilter === 'veg' ? 'all' : 'veg')}
              sx={{
                backgroundColor:
                  dietFilter === 'veg' ? 'rgba(46, 125, 50, 0.14)' : brandColors.white,
                color: dietFilter === 'veg' ? brandColors.vegGreen : brandColors.charcoal,
                border: `1px solid ${dietFilter === 'veg' ? brandColors.vegGreen : brandColors.border}`,
                fontWeight: dietFilter === 'veg' ? 600 : 500,
              }}
            />

            <Chip
              icon={<VegNonVegBadge isVeg={false} size={14} />}
              label="Non-Veg"
              clickable
              onClick={() => onDietChange(dietFilter === 'non-veg' ? 'all' : 'non-veg')}
              sx={{
                backgroundColor:
                  dietFilter === 'non-veg' ? 'rgba(183, 28, 28, 0.12)' : brandColors.white,
                color: dietFilter === 'non-veg' ? brandColors.nonVegRed : brandColors.charcoal,
                border: `1px solid ${dietFilter === 'non-veg' ? brandColors.nonVegRed : brandColors.border}`,
                fontWeight: dietFilter === 'non-veg' ? 600 : 500,
              }}
            />

            <Chip
              label="Vegan"
              clickable
              onClick={onToggleVegan}
              sx={{
                backgroundColor: onlyVegan ? brandColors.olive : brandColors.white,
                color: onlyVegan ? brandColors.white : brandColors.charcoal,
                border: `1px solid ${onlyVegan ? brandColors.olive : brandColors.border}`,
              }}
            />

            <Chip
              label="High Protein (15g+)"
              clickable
              onClick={onToggleHighProtein}
              sx={{
                backgroundColor: onlyHighProtein ? brandColors.olive : brandColors.white,
                color: onlyHighProtein ? brandColors.white : brandColors.charcoal,
                border: `1px solid ${onlyHighProtein ? brandColors.olive : brandColors.border}`,
              }}
            />

            <Chip
              label="Low Calorie (≤250 kcal)"
              clickable
              onClick={onToggleLowCalorie}
              sx={{
                backgroundColor: onlyLowCalorie ? brandColors.olive : brandColors.white,
                color: onlyLowCalorie ? brandColors.white : brandColors.charcoal,
                border: `1px solid ${onlyLowCalorie ? brandColors.olive : brandColors.border}`,
              }}
            />
          </Stack>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  color="secondary"
                  checked={onlyBestseller}
                  onChange={onToggleBestseller}
                />
              }
              label="Bestsellers Only"
              sx={{ '& .MuiFormControlLabel-label': { fontSize: '0.86rem', fontWeight: 500 } }}
            />

            {hasActiveFilters && (
              <Button
                size="small"
                color="secondary"
                startIcon={<FilterListOffIcon />}
                onClick={onResetFilters}
              >
                Reset
              </Button>
            )}
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default FilterPanel;
