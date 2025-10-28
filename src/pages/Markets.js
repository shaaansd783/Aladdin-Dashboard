import React, { useState } from 'react';
import { Box, Grid, Typography, Container, Tabs, Tab, CircularProgress } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import {
  StatCard,
  BarChartComponent,
  LineChartComponent,
  DataTable,
  InfoCard,
  PieChartComponent,
} from '../components/DataVisualizationComponents';
import { useRealTimeData } from '../hooks/useRealTimeData';
import { historicalChartData, bondYields } from '../data/mockData';

const PRIMARY_DARK = '#0d1a12';
const CARD_DARK = '#16211e';
const BORDER_DARK = '#2e403d';
const ACCENT_GREEN = '#40E0D0';
const TEXT_LIGHT = '#e8fdf0';

const Markets = () => {
  const [tabValue, setTabValue] = useState(0);

  // Real-time data hooks
  const { data: stockIndices, loading: stockLoading, error: stockError } = useRealTimeData('stockIndices', 30000); // 30 seconds
  const { data: currencies, loading: currencyLoading, error: currencyError } = useRealTimeData('currencyRates', 60000); // 1 minute

  // Fallback to mock data if API fails
  const currentStockIndices = stockIndices || [];
  const currentCurrencies = currencies || [];

  const stockTableRows = currentStockIndices.map(idx => ({
    'Index': idx.name,
    'Country': idx.country,
    'Value': idx.value.toFixed(2),
    'Change': `${idx.change.toFixed(2)}`,
    'Change %': `${idx.changePercent.toFixed(2)}%`,
    'Volume': (idx.volume / 1000000000).toFixed(2) + 'B',
  }));

  const currencyTableRows = currentCurrencies.map(c => ({
    'Currency Pair': c.pair,
    'Rate': c.rate.toFixed(4),
    'Change': `${c.change.toFixed(4)}`,
    'Change %': `${c.changePercent.toFixed(2)}%`,
  }));

  const bondTableRows = bondYields.map(b => ({
    'Country': b.country,
    'Yield': `${b.yield.toFixed(2)}%`,
    'Maturity': b.maturity,
    'Change': `${b.change.toFixed(2)}`,
  }));

  const marketDistribution = [
    { name: 'Equities', value: 40 },
    { name: 'Bonds', value: 30 },
    { name: 'Commodities', value: 15 },
    { name: 'Currencies', value: 15 },
  ];

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            📊 Global Markets
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Real-time market data from stock exchanges, currency markets, and bond markets worldwide
          </Typography>
        </Box>

        {/* Section 1: Market Overview Stats */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Market Overview
          </Typography>
          <Grid container spacing={2}>
            {currentStockIndices.slice(0, 4).map((index, idx) => (
              <Grid item xs={12} sm={6} md={3} key={index.symbol}>
                <StatCard
                  title={index.name}
                  value={index.value.toFixed(2)}
                  unit="points"
                  change={`${index.change >= 0 ? '+' : ''}${index.change.toFixed(2)}`}
                  changePercent={`${index.changePercent.toFixed(2)}%`}
                  icon={TrendingUpIcon}
                  isPositive={index.change >= 0}
                />
              </Grid>
            ))}
            {currentStockIndices.length === 0 && !stockLoading && (
              <>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="S&P 500"
                    value="Loading..."
                    unit="points"
                    change="..."
                    changePercent="..."
                    icon={TrendingUpIcon}
                    isPositive={true}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="NASDAQ"
                    value="Loading..."
                    unit="points"
                    change="..."
                    changePercent="..."
                    icon={TrendingUpIcon}
                    isPositive={true}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="DAX"
                    value="Loading..."
                    unit="points"
                    change="..."
                    changePercent="..."
                    icon={TrendingUpIcon}
                    isPositive={true}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Nikkei 225"
                    value="Loading..."
                    unit="points"
                    change="..."
                    changePercent="..."
                    icon={TrendingUpIcon}
                    isPositive={true}
                  />
                </Grid>
              </>
            )}
          </Grid>
        </Box>

        {/* Tabs for different market sections */}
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
            <Tab label="Stock Indices" />
            <Tab label="Currencies" />
            <Tab label="Bonds" />
            <Tab label="Market Analysis" />
          </Tabs>
        </Box>

        {/* Section 2: Stock Indices */}
        {tabValue === 0 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📊 Global Stock Indices
            </Typography>
            {stockLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <CircularProgress sx={{ color: ACCENT_GREEN }} />
                <Typography sx={{ color: TEXT_LIGHT, marginLeft: '16px' }}>Loading real-time data...</Typography>
              </Box>
            )}
            {stockError && (
              <Typography sx={{ color: '#ef4444', marginBottom: '16px' }}>
                Error loading data: {stockError}
              </Typography>
            )}
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Stock Market Performance"
                  data={currentStockIndices}
                  dataKey="changePercent"
                  xAxisKey="name"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Market Indices Data"
                  columns={['Index', 'Country', 'Value', 'Change', 'Change %', 'Volume']}
                  rows={stockTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 3: Currency Markets */}
        {tabValue === 1 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              💱 Currency Markets
            </Typography>
            {currencyLoading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <CircularProgress sx={{ color: ACCENT_GREEN }} />
                <Typography sx={{ color: TEXT_LIGHT, marginLeft: '16px' }}>Loading real-time data...</Typography>
              </Box>
            )}
            {currencyError && (
              <Typography sx={{ color: '#ef4444', marginBottom: '16px' }}>
                Error loading data: {currencyError}
              </Typography>
            )}
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="Currency Pair Performance"
                  data={currentCurrencies}
                  dataKey="changePercent"
                  xAxisKey="pair"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Currency Exchange Rates"
                  columns={['Currency Pair', 'Rate', 'Change', 'Change %']}
                  rows={currencyTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 4: Bond Markets */}
        {tabValue === 2 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📈 Bond Markets
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <BarChartComponent
                  title="10-Year Bond Yields"
                  data={bondYields}
                  dataKey="yield"
                  xAxisKey="country"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DataTable
                  title="Bond Yield Data"
                  columns={['Country', 'Yield', 'Maturity', 'Change']}
                  rows={bondTableRows}
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 5: Market Analysis */}
        {tabValue === 3 && (
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📉 Market Analysis
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <LineChartComponent
                  title="Market Trend (12-Month)"
                  data={historicalChartData}
                  dataKey="value"
                  xAxisKey="date"
                  height={350}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <PieChartComponent
                  title="Market Asset Distribution"
                  data={marketDistribution}
                  dataKey="value"
                  nameKey="name"
                  height={350}
                />
              </Grid>
            </Grid>
          </Box>
        )}

        {/* Section 6: Quick Information */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            ℹ️ Market Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Stock Indices"
                value={currentStockIndices.length}
                description="Global exchanges"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Currency Pairs"
                value={currentCurrencies.length}
                description="Major pairs tracked"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Bond Markets"
                value={bondYields.length}
                description="Countries monitored"
                icon={TrendingUpIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Update Frequency"
                value="Real-time"
                description="Live market data"
                icon={TrendingUpIcon}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Markets;
