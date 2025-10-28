import React, { useState, useMemo } from 'react';
import { Box, Grid, Typography, Container, TextField, MenuItem, Pagination } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PublicIcon from '@mui/icons-material/Public';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import {
  StatCard,
  BarChartComponent,
  PieChartComponent,
  DataTable,
  ScatterChartComponent,
  InfoCard,
} from '../components/DataVisualizationComponents';
import { countriesData, regionalData } from '../data/mockData';

// Using new palette colors
const PRIMARY_DARK = '#14213D'; // Oxford Blue
const CARD_DARK = '#FFFFFF'; // White
const BORDER_DARK = '#5A5A5A'; // Steel Gray
const ACCENT_GREEN = '#00AEEF'; // Sky Blue
const ACCENT_PURPLE = '#00AEEF'; // Sky Blue (using accent for consistency)
const TEXT_LIGHT = '#111111'; // Jet Black

const Countries = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  // Filter and sort countries
  const filteredCountries = useMemo(() => {
    let filtered = countriesData.filter(country => {
      const matchesSearch = country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           country.capital.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           country.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContinent = selectedContinent === 'All' || country.continent === selectedContinent;
      return matchesSearch && matchesContinent;
    });

    // Sort
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'gdp':
          return b.gdpGrowth - a.gdpGrowth;
        case 'inflation':
          return b.inflation - a.inflation;
        case 'population':
          return b.population - a.population;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchTerm, selectedContinent, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
  const paginatedCountries = filteredCountries.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  // Prepare data for visualizations
  const continents = ['All', ...new Set(countriesData.map(c => c.continent))];

  const gdpByContinent = continents.filter(c => c !== 'All').map(continent => ({
    name: continent,
    gdp: countriesData
      .filter(c => c.continent === continent)
      .reduce((sum, c) => sum + c.gdpGrowth, 0) / countriesData.filter(c => c.continent === continent).length,
  }));

  const populationByContinent = continents.filter(c => c !== 'All').map(continent => ({
    name: continent,
    population: countriesData.filter(c => c.continent === continent).reduce((sum, c) => sum + c.population, 0),
  }));

  const countryTableRows = paginatedCountries.map(country => ({
    'Country': country.name,
    'Capital': country.capital,
    'Code': country.code,
    'GDP Growth': `${country.gdpGrowth}%`,
    'Inflation': `${country.inflation}%`,
    'Unemployment': `${country.unemployment}%`,
    'Population': (country.population / 1000000).toFixed(1) + 'M',
  }));

  const scatterData = filteredCountries.map(c => ({
    ...c,
    gdp: c.gdpGrowth,
    inflation: c.inflation,
    name: c.name,
  }));

  const continentDistribution = continents.filter(c => c !== 'All').map(continent => ({
    name: continent,
    value: countriesData.filter(c => c.continent === continent).length,
  }));

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            Global Countries Database
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Economic indicators and statistics for {countriesData.length} countries worldwide
          </Typography>
        </Box>

        {/* Section 1: Search & Filter */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            🔍 Search & Filter Countries
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                placeholder="Search by country name, capital, or code..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setPage(1);
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: TEXT_LIGHT,
                    '& fieldset': { borderColor: BORDER_DARK },
                    '&:hover fieldset': { borderColor: ACCENT_GREEN },
                  },
                  '& .MuiOutlinedInput-input::placeholder': {
                    color: TEXT_LIGHT,
                    opacity: 0.5,
                  },
                }}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ color: ACCENT_GREEN, marginRight: '8px' }} />,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                select
                fullWidth
                label="Continent"
                value={selectedContinent}
                onChange={(e) => {
                  setSelectedContinent(e.target.value);
                  setPage(1);
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: TEXT_LIGHT,
                    '& fieldset': { borderColor: BORDER_DARK },
                  },
                  '& .MuiInputBase-input': { color: TEXT_LIGHT },
                }}
              >
                {continents.map(continent => (
                  <MenuItem key={continent} value={continent}>{continent}</MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                select
                fullWidth
                label="Sort By"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: TEXT_LIGHT,
                    '& fieldset': { borderColor: BORDER_DARK },
                  },
                  '& .MuiInputBase-input': { color: TEXT_LIGHT },
                }}
              >
                <MenuItem value="name">Country Name</MenuItem>
                <MenuItem value="gdp">GDP Growth</MenuItem>
                <MenuItem value="inflation">Inflation</MenuItem>
                <MenuItem value="population">Population</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </Box>

        {/* Section 2: Key Statistics */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📊 Global Statistics
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Total Countries"
                value={countriesData.length}
                unit="countries"
                change="+5"
                changePercent="1.9"
                icon={PublicIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Avg GDP Growth"
                value={(countriesData.reduce((sum, c) => sum + c.gdpGrowth, 0) / countriesData.length).toFixed(2)}
                unit="%"
                change="+0.3"
                changePercent="2.1"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Avg Inflation"
                value={(countriesData.reduce((sum, c) => sum + c.inflation, 0) / countriesData.length).toFixed(2)}
                unit="%"
                change="+0.1"
                changePercent="0.8"
                icon={TrendingUpIcon}
                isPositive={false}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Continents"
                value={new Set(countriesData.map(c => c.continent)).size}
                unit="continents"
                change="+0"
                changePercent="0"
                icon={PublicIcon}
                isPositive={true}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 3: Countries Data Table */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📋 Countries List ({filteredCountries.length} results)
          </Typography>
          <DataTable
            title={`Showing ${(page - 1) * itemsPerPage + 1}-${Math.min(page * itemsPerPage, filteredCountries.length)} of ${filteredCountries.length}`}
            columns={['Country', 'Capital', 'Code', 'GDP Growth', 'Inflation', 'Unemployment', 'Population']}
            rows={countryTableRows}
            height={500}
          />
          <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '16px' }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, value) => setPage(value)}
              sx={{
                '& .MuiPaginationItem-root': { color: TEXT_LIGHT },
                '& .MuiPaginationItem-page.Mui-selected': { backgroundColor: ACCENT_GREEN, color: PRIMARY_DARK },
              }}
            />
          </Box>
        </Box>

        {/* Section 4: GDP Growth by Continent */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Economic Indicators by Continent
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Average GDP Growth by Continent"
                data={gdpByContinent}
                dataKey="gdp"
                xAxisKey="name"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Total Population by Continent"
                data={populationByContinent.map(d => ({...d, population: d.population / 1000000}))}
                dataKey="population"
                xAxisKey="name"
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 5: Scatter Plot & Distribution */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            🗺️ Country Distribution & Correlation
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <ScatterChartComponent
                title="GDP Growth vs Inflation Rate"
                data={scatterData}
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <PieChartComponent
                title="Countries by Continent"
                data={continentDistribution}
                dataKey="value"
                nameKey="name"
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 6: Regional Information */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            🌍 Regional Overview
          </Typography>
          <Grid container spacing={2}>
            {Object.entries(regionalData).map(([region, data]) => (
              <Grid item xs={12} sm={6} md={4} key={region}>
                <InfoCard
                  title={region}
                  value={data.countries.length}
                  description={`GDP: ${data.gdpGrowth}% | Inflation: ${data.inflation}% | Unemployment: ${data.unemployment}%`}
                  icon={PublicIcon}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Countries;
