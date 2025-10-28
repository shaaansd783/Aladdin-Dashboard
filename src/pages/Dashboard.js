import React from 'react';
import { Box, Grid, Typography, Container } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import {
  StatCard,
  BarChartComponent,
  LineChartComponent,
  DataTable,
  InfoCard,
  PieChartComponent,
  AreaChartComponent,
} from '../components/DataVisualizationComponents';
import {
  gdpGrowthData,
  inflationData,
  stockMarketIndices,
  historicalChartData,
  commodityPrices,
} from '../data/mockData';

const PRIMARY_DARK = '#0d1a12';
const CARD_DARK = '#16211e';
const BORDER_DARK = '#2e403d';
const ACCENT_GREEN = '#40E0D0';
const ACCENT_PURPLE = '#9333ea';
const TEXT_LIGHT = '#e8fdf0';

const Dashboard = () => {
  // Prepare data for visualizations
  const topGainers = gdpGrowthData.slice(0, 5);
  const topLosers = gdpGrowthData.slice(-5).reverse();

  const gdpTableRows = gdpGrowthData.slice(0, 5).map(d => ({
    'Country': d.country,
    'GDP Growth': `${d.gdp}%`,
    'Forecast': `${d.forecast}%`,
  }));

  const inflationTableRows = inflationData.slice(0, 5).map(d => ({
    'Country': d.country,
    'Inflation': `${d.inflation}%`,
    'Forecast': `${d.forecast}%`,
  }));

  const commodityTableRows = commodityPrices.slice(0, 5).map(c => ({
    'Commodity': c.name,
    'Price': `${c.price.toFixed(2)} ${c.unit}`,
    'Change %': `${c.changePercent.toFixed(2)}%`,
  }));

  const regionalDistribution = [
    { name: 'North America', value: 35 },
    { name: 'Europe', value: 25 },
    { name: 'Asia Pacific', value: 30 },
    { name: 'Emerging Markets', value: 10 },
  ];

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            📊 Global Dashboard
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Real-time global economic and market data
          </Typography>
        </Box>

        {/* Section 1: Global Economic Metrics */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Global Economic Metrics
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Global Avg GDP"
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
                title="Global Avg Inflation"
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
                title="Top Gainer"
                value={topGainers[0].country}
                unit={`${topGainers[0].gdp}%`}
                change="+0.5"
                changePercent="3.2"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Top Loser"
                value={topLosers[0].country}
                unit={`${topLosers[0].gdp}%`}
                change="-0.3"
                changePercent="1.8"
                icon={TrendingUpIcon}
                isPositive={false}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 2: GDP Growth Analysis */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📊 GDP Growth Analysis
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Top GDP Growth Countries"
                data={gdpGrowthData.slice(0, 8)}
                dataKey="gdp"
                xAxisKey="country"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <DataTable
                title="GDP Growth Forecast"
                columns={['Country', 'GDP Growth', 'Forecast']}
                rows={gdpTableRows}
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 3: Inflation & Unemployment */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            💹 Inflation & Unemployment Trends
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Inflation Rates"
                data={inflationData.slice(0, 8)}
                dataKey="inflation"
                xAxisKey="country"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <DataTable
                title="Inflation Forecast"
                columns={['Country', 'Inflation', 'Forecast']}
                rows={inflationTableRows}
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 4: Stock Market Indices */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Global Stock Market Indices
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Market Performance"
                data={stockMarketIndices}
                dataKey="changePercent"
                xAxisKey="name"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <DataTable
                title="Market Indices"
                columns={['Index', 'Value', 'Change %']}
                rows={stockMarketIndices.map(idx => ({
                  'Index': idx.name,
                  'Value': idx.value.toFixed(2),
                  'Change %': `${idx.changePercent.toFixed(2)}%`,
                }))}
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 5: Historical Trends & Commodity Prices */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📉 Historical Trends & Commodities
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <LineChartComponent
                title="12-Month Economic Trend"
                data={historicalChartData}
                dataKey="value"
                xAxisKey="date"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <DataTable
                title="Commodity Prices"
                columns={['Commodity', 'Price', 'Change %']}
                rows={commodityTableRows}
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 6: Regional Distribution & Market Overview */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            🌍 Regional Distribution & Market Overview
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <PieChartComponent
                title="Regional Market Distribution"
                data={regionalDistribution}
                dataKey="value"
                nameKey="name"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <AreaChartComponent
                title="Market Growth Over Time"
                data={historicalChartData}
                dataKey="value"
                xAxisKey="date"
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 7: Quick Information */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_PURPLE, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            ℹ️ Quick Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Countries Tracked"
                value={gdpGrowthData.length}
                description="Economic data"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Market Indices"
                value={stockMarketIndices.length}
                description="Global exchanges"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Commodities"
                value={commodityPrices.length}
                description="Tracked daily"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Data Sources"
                value="3"
                description="Trading Economics, World Bank, Yahoo Finance"
                icon={TrendingUpIcon}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;
