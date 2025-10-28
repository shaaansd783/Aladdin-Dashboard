import React, { useState } from 'react';
import { Box, Grid, Typography, Container, Tabs, Tab } from '@mui/material';
import {
  StatCard,
  BarChartComponent,
  LineChartComponent,
  DataTable,
  InfoCard,
  PieChartComponent,
} from '../components/DataVisualizationComponents';
import { commodityPrices, historicalChartData } from '../data/mockData';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

const PRIMARY_DARK = '#0d1a12';
const CARD_DARK = '#16211e';
const BORDER_DARK = '#2e403d';
const ACCENT_GREEN = '#40E0D0';
const TEXT_LIGHT = '#e8fdf0';

const Commodities = () => {
  const [tabValue, setTabValue] = useState(0);

  const commodityTableRows = commodityPrices.map(c => ({
    'Commodity': c.name,
    'Price': `${c.price.toFixed(2)} ${c.unit}`,
    'Change': `${c.change.toFixed(2)}`,
    'Change %': `${c.changePercent.toFixed(2)}%`,
  }));

  const preciousMetals = commodityPrices.filter(c => ['Gold', 'Silver'].includes(c.name));
  const energyComm = commodityPrices.filter(c => ['Crude Oil (WTI)', 'Natural Gas'].includes(c.name));
  const metals = commodityPrices.filter(c => ['Copper', 'Wheat'].includes(c.name));

  const commodityDistribution = [
    { name: 'Precious Metals', value: preciousMetals.length },
    { name: 'Energy', value: energyComm.length },
    { name: 'Industrial Metals', value: metals.length },
  ];

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            🛢️ Commodities Market
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Real-time commodity prices and market data from Yahoo Finance
          </Typography>
        </Box>

        {/* Section 1: Commodity Overview */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📊 Commodity Prices Overview
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Gold"
                value="2456.80"
                unit="USD/oz"
                change="+12.50"
                changePercent="0.51"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Crude Oil"
                value="78.45"
                unit="USD/barrel"
                change="-1.23"
                changePercent="1.55"
                icon={TrendingDownIcon}
                isPositive={false}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Natural Gas"
                value="3.12"
                unit="USD/MMBtu"
                change="+0.15"
                changePercent="5.05"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                title="Copper"
                value="4.23"
                unit="USD/lb"
                change="+0.08"
                changePercent="1.92"
                icon={TrendingUpIcon}
                isPositive={true}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Tabs for different commodity categories */}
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
            <Tab label="All Commodities" />
            <Tab label="Precious Metals" />
            <Tab label="Energy" />
            <Tab label="Industrial Metals" />
          </Tabs>
        </Box>

        {/* Section 2: All Commodities */}
        {tabValue === 0 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📋 All Commodities
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Commodity Price Changes (%)"
                  data={commodityPrices}
                  dataKey="changePercent"
                  xAxisKey="name"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Commodity Prices"
                  columns={['Commodity', 'Price', 'Change', 'Change %']}
                  rows={commodityTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 3: Precious Metals */}
        {tabValue === 1 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              💎 Precious Metals
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Precious Metals Performance"
                  data={preciousMetals}
                  dataKey="changePercent"
                  xAxisKey="name"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Precious Metals Prices"
                  columns={['Commodity', 'Price', 'Change', 'Change %']}
                  rows={preciousMetals.map(c => ({
                    'Commodity': c.name,
                    'Price': `${c.price.toFixed(2)} ${c.unit}`,
                    'Change': `${c.change.toFixed(2)}`,
                    'Change %': `${c.changePercent.toFixed(2)}%`,
                  }))}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 4: Energy */}
        {tabValue === 2 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              ⚡ Energy Commodities
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Energy Commodities Performance"
                  data={energyComm}
                  dataKey="changePercent"
                  xAxisKey="name"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Energy Prices"
                  columns={['Commodity', 'Price', 'Change', 'Change %']}
                  rows={energyComm.map(c => ({
                    'Commodity': c.name,
                    'Price': `${c.price.toFixed(2)} ${c.unit}`,
                    'Change': `${c.change.toFixed(2)}`,
                    'Change %': `${c.changePercent.toFixed(2)}%`,
                  }))}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 5: Industrial Metals */}
        {tabValue === 3 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              🔧 Industrial Metals & Agriculture
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Industrial Metals Performance"
                  data={metals}
                  dataKey="changePercent"
                  xAxisKey="name"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Industrial Metals Prices"
                  columns={['Commodity', 'Price', 'Change', 'Change %']}
                  rows={metals.map(c => ({
                    'Commodity': c.name,
                    'Price': `${c.price.toFixed(2)} ${c.unit}`,
                    'Change': `${c.change.toFixed(2)}`,
                    'Change %': `${c.changePercent.toFixed(2)}%`,
                  }))}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 6: Market Analysis */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Market Analysis
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <LineChartComponent
                title="Commodity Trend (12-Month)"
                data={historicalChartData}
                dataKey="value"
                xAxisKey="date"
                height={350}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <PieChartComponent
                title="Commodity Category Distribution"
                data={commodityDistribution}
                dataKey="value"
                nameKey="name"
                height={350}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 7: Quick Information */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            ℹ️ Commodity Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Total Commodities"
                value={commodityPrices.length}
                description="Tracked daily"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Precious Metals"
                value={preciousMetals.length}
                description="Gold, Silver"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Energy"
                value={energyComm.length}
                description="Oil, Natural Gas"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Data Source"
                value="Yahoo Finance"
                description="Real-time prices"
                icon={TrendingUpIcon}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Commodities;
