import React, { useState } from 'react';
import { Box, Grid, Typography, Container, Tabs, Tab } from '@mui/material';
import {
  StatCard,
  BarChartComponent,
  LineChartComponent,
  DataTable,
  InfoCard,
  MultiLineChartComponent,
} from '../components/DataVisualizationComponents';
import { gdpGrowthData, inflationData, unemploymentData, historicalChartData } from '../data/mockData';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

// Using new palette colors
const PRIMARY_DARK = '#14213D'; // Oxford Blue
const CARD_DARK = '#FFFFFF'; // White
const BORDER_DARK = '#5A5A5A'; // Steel Gray
const ACCENT_GREEN = '#00AEEF'; // Sky Blue
const TEXT_LIGHT = '#111111'; // Jet Black

const Indicators = () => {
  const [tabValue, setTabValue] = useState(0);

  const gdpTableRows = gdpGrowthData.map(d => ({
    'Country': d.country,
    'GDP Growth': `${d.gdp}%`,
    'Previous': `${d.previous}%`,
    'Forecast': `${d.forecast}%`,
  }));

  const inflationTableRows = inflationData.map(d => ({
    'Country': d.country,
    'Inflation': `${d.inflation}%`,
    'Previous': `${d.previous}%`,
    'Forecast': `${d.forecast}%`,
  }));

  const unemploymentTableRows = unemploymentData.map(d => ({
    'Country': d.country,
    'Unemployment': `${d.unemployment}%`,
    'Previous': `${d.previous}%`,
    'Forecast': `${d.forecast}%`,
  }));

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            📊 Economic Indicators
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Comprehensive economic indicators from Trading Economics and World Bank
          </Typography>
        </Box>

        {/* Section 1: Key Indicators Overview */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Global Indicators Overview
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Avg GDP Growth"
                value={(gdpGrowthData.reduce((sum, d) => sum + d.gdp, 0) / gdpGrowthData.length).toFixed(2)}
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
                value={(inflationData.reduce((sum, d) => sum + d.inflation, 0) / inflationData.length).toFixed(2)}
                unit="%"
                change="+0.1"
                changePercent="0.8"
                icon={TrendingUpIcon}
                isPositive={false}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Avg Unemployment"
                value={(unemploymentData.reduce((sum, d) => sum + d.unemployment, 0) / unemploymentData.length).toFixed(2)}
                unit="%"
                change="-0.2"
                changePercent="1.5"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Countries Tracked"
                value={gdpGrowthData.length + inflationData.length + unemploymentData.length}
                unit="data points"
                change="+5"
                changePercent="1.9"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Tabs for different indicators */}
        <Box sx={{ marginBottom: '32px' }}>
          <Tabs
            value={tabValue}
            onChange={(e, newValue) => setTabValue(newValue)}
            sx={{
              borderBottom: `1px solid ${BORDER_DARK}`,
              '& .MuiTab-root': { color: TEXT_LIGHT },
              '& .MuiTab-root.Mui-selected': { color: ACCENT_GREEN },
            }}
          >
            <Tab label="GDP Growth" />
            <Tab label="Inflation" />
            <Tab label="Unemployment" />
            <Tab label="Trends" />
          </Tabs>
        </Box>

        {/* Section 2: GDP Growth */}
        {tabValue === 0 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📈 GDP Annual Growth Rate
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="GDP Growth by Country"
                  data={gdpGrowthData}
                  dataKey="gdp"
                  xAxisKey="country"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="GDP Growth Forecast"
                  columns={['Country', 'GDP Growth', 'Previous', 'Forecast']}
                  rows={gdpTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 3: Inflation */}
        {tabValue === 1 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              💹 Inflation Rate (CPI)
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Inflation Rate by Country"
                  data={inflationData}
                  dataKey="inflation"
                  xAxisKey="country"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Inflation Forecast"
                  columns={['Country', 'Inflation', 'Previous', 'Forecast']}
                  rows={inflationTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 4: Unemployment */}
        {tabValue === 2 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              👥 Unemployment Rate
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Unemployment Rate by Country"
                  data={unemploymentData}
                  dataKey="unemployment"
                  xAxisKey="country"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Unemployment Forecast"
                  columns={['Country', 'Unemployment', 'Previous', 'Forecast']}
                  rows={unemploymentTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 5: Trends */}
        {tabValue === 3 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📉 12-Month Trends
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <MultiLineChartComponent
                  title="Economic Indicators Trend"
                  data={historicalChartData}
                  lines={[
                    { key: 'gdp', color: ACCENT_GREEN },
                    { key: 'inflation', color: '#ff6b6b' },
                    { key: 'unemployment', color: '#4ecdc4' },
                  ]}
                  xAxisKey="date"
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 6: Quick Information */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            ℹ️ Indicator Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="GDP Data Points"
                value={gdpGrowthData.length}
                description="Countries tracked"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Inflation Data Points"
                value={inflationData.length}
                description="Countries tracked"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Unemployment Data Points"
                value={unemploymentData.length}
                description="Countries tracked"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Data Source"
                value="Trading Economics"
                description="& World Bank"
                icon={TrendingUpIcon}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Indicators;
