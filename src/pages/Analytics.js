import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, Card, CardContent, Typography, Chip, Box, Container, Tabs, Tab, Button } from '@mui/material';
import { Analytics as AnalyticsIcon, TrendingUp, Public, AccountBalance, Home } from '@mui/icons-material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import {
  BarChartComponent,
  LineChartComponent,
  DataTable,
  StatCard,
  InfoCard,
  PieChartComponent,
  MultiLineChartComponent,
} from '../components/DataVisualizationComponents';
import {
  gdpGrowthData,
  inflationData,
  unemploymentData,
  stockMarketIndices,
  historicalChartData,
  bondYields,
  housingData,
  countriesData,
} from '../data/mockData';

// Color constants
const PRIMARY_DARK = '#0d1a12';
const CARD_DARK = '#16211e';
const BORDER_DARK = '#2e403d';
const ACCENT_GREEN = '#40E0D0';
const TEXT_LIGHT = '#e8fdf0';

// --- Enhanced Mock Data with Analytics ---
const analyticsSections = {
  countries: {
    title: "Country Risk & Forecast Analytics",
    icon: <Public sx={{ color: 'primary.main', fontSize: '2rem' }} />,
    description: "Comprehensive risk assessment and economic forecasts for major economies",
    data: [
      { name: 'US Risk Score', value: 'Low (3/10)', forecast: 'Stable', trend: 'down', confidence: 95 },
      { name: 'China Risk Score', value: 'Medium (6/10)', forecast: 'Improving', trend: 'up', confidence: 78 },
      { name: 'Emerging Markets', value: 'High (8/10)', forecast: 'Volatile', trend: 'up', confidence: 65 },
      { name: 'EU Risk Score', value: 'Low-Medium (4/10)', forecast: 'Stable', trend: 'down', confidence: 88 },
    ]
  },
  markets: {
    title: "Market Volatility & Trend Analysis",
    icon: <TrendingUp sx={{ color: 'primary.main', fontSize: '2rem' }} />,
    description: "Real-time market volatility metrics and trend analysis",
    data: [
      { name: 'S&P 500 Volatility', value: '18.5 (VIX)', forecast: 'Decreasing', trend: 'down', confidence: 92 },
      { name: 'Global Equity Trend', value: 'Bullish', forecast: 'Strong', trend: 'up', confidence: 85 },
      { name: 'Sector Rotation', value: 'Tech to Health', forecast: 'Ongoing', trend: 'flat', confidence: 72 },
      { name: 'Bond Market Trend', value: 'Bearish', forecast: 'Weakening', trend: 'down', confidence: 80 },
    ]
  },
  bonds: {
    title: "Fixed Income Portfolio Optimization",
    icon: <AccountBalance sx={{ color: 'primary.main', fontSize: '2rem' }} />,
    description: "Bond market analysis and fixed income portfolio recommendations",
    data: [
      { name: 'Duration Risk', value: 'Moderate', forecast: 'Neutral', trend: 'flat', confidence: 87 },
      { name: 'Credit Spread', value: 'Tight', forecast: 'Expanding', trend: 'up', confidence: 79 },
      { name: 'Optimal Allocation', value: '70% Gov, 30% Corp', forecast: 'Stable', trend: 'flat', confidence: 91 },
      { name: 'Yield Curve', value: 'Inverted', forecast: 'Normalizing', trend: 'up', confidence: 75 },
    ]
  },
  housing: {
    title: "Real Estate Investment Forecast",
    icon: <Home sx={{ color: 'primary.main', fontSize: '2rem' }} />,
    description: "Real estate market analysis and investment opportunities",
    data: [
      { name: 'Residential Price Forecast', value: '+3.5% YoY', forecast: 'Moderate Growth', trend: 'up', confidence: 83 },
      { name: 'Commercial Vacancy', value: '12.5%', forecast: 'Slight Increase', trend: 'up', confidence: 77 },
      { name: 'Best Region', value: 'Southeast Asia', forecast: 'High Potential', trend: 'flat', confidence: 68 },
      { name: 'Rental Yield', value: '4.2%', forecast: 'Stable', trend: 'flat', confidence: 86 },
    ]
  },
};

const getChipColor = (trend) => {
  if (trend === 'up') return { backgroundColor: '#ff6b6b', color: 'text.primary' };
  if (trend === 'down') return { backgroundColor: 'primary.main', color: 'background.paper' };
  return { backgroundColor: 'text.secondary', color: 'text.primary' };
};

const getTrendIcon = (trend) => {
  if (trend === 'up') return <TrendingUpIcon sx={{ fontSize: '1rem', marginLeft: '4px' }} />;
  if (trend === 'down') return <TrendingDownIcon sx={{ fontSize: '1rem', marginLeft: '4px' }} />;
  return null;
};

export default function EnhancedAnalytics({ section = 'countries' }) {
  const [activeSection, setActiveSection] = useState(section);
  const [tabValue, setTabValue] = useState(0);
  const currentSection = analyticsSections[activeSection] || analyticsSections.countries;

  // Prepare data for visualizations based on section
  const getVisualizationData = () => {
    switch(activeSection) {
      case 'countries':
        return {
          chartData: gdpGrowthData,
          tableData: countriesData.slice(0, 8).map(c => ({
            'Country': c.name,
            'GDP Growth': `${c.gdpGrowth}%`,
            'Inflation': `${c.inflation}%`,
            'Unemployment': `${c.unemployment}%`,
          })),
          columns: ['Country', 'GDP Growth', 'Inflation', 'Unemployment'],
        };
      case 'markets':
        return {
          chartData: stockMarketIndices,
          tableData: stockMarketIndices.map(idx => ({
            'Index': idx.name,
            'Value': idx.value.toFixed(2),
            'Change %': `${idx.changePercent.toFixed(2)}%`,
            'Country': idx.country,
          })),
          columns: ['Index', 'Value', 'Change %', 'Country'],
        };
      case 'bonds':
        return {
          chartData: bondYields,
          tableData: bondYields.map(b => ({
            'Country': b.country,
            'Yield': `${b.yield.toFixed(2)}%`,
            'Maturity': b.maturity,
            'Change': `${b.change.toFixed(2)}`,
          })),
          columns: ['Country', 'Yield', 'Maturity', 'Change'],
        };
      case 'housing':
        return {
          chartData: housingData,
          tableData: housingData.map(h => ({
            'Country': h.country,
            'Median Price': `$${h.medianPrice.toLocaleString()}`,
            'Change': `${h.change}%`,
            'Inventory': `${h.inventory} months`,
          })),
          columns: ['Country', 'Median Price', 'Change', 'Inventory'],
        };
      default:
        return { chartData: [], tableData: [], columns: [] };
    }
  };

  const vizData = getVisualizationData();

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
              📊 Advanced Analytics & Forecasting
            </Typography>
            <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
              Risk assessment, market analysis, and investment forecasts
            </Typography>
          </Box>
        </motion.div>

        {/* Section Selector */}
        <Box sx={{ marginBottom: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {Object.entries(analyticsSections).map(([key, section]) => (
            <motion.div key={key} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => {
                  setActiveSection(key);
                  setTabValue(0);
                }}
                sx={{
                  backgroundColor: activeSection === key ? ACCENT_GREEN : BORDER_DARK,
                  color: activeSection === key ? PRIMARY_DARK : TEXT_LIGHT,
                  padding: '10px 20px',
                  borderRadius: '8px',
                  textTransform: 'none',
                  fontWeight: 'bold',
                  '&:hover': {
                    backgroundColor: activeSection === key ? '#00C5CD' : BORDER_DARK,
                  },
                }}
              >
                {section.icon}
                <span style={{ marginLeft: '8px' }}>{section.title.split(' ')[0]}</span>
              </Button>
            </motion.div>
          ))}
        </Box>

        {/* Section Title & Description */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ marginBottom: '32px' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              {currentSection.icon}
              <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.75rem', fontWeight: 'bold' }}>
                {currentSection.title}
              </Typography>
            </Box>
            <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
              {currentSection.description}
            </Typography>
          </Box>

          {/* Section 1: Analytics Cards */}
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📈 Key Metrics & Forecasts
            </Typography>
            <Grid container spacing={2}>
              {currentSection.data.map((item, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    style={{ height: '100%' }}
                  >
                    <Card sx={{
                      backgroundColor: CARD_DARK,
                      borderRadius: '12px',
                      border: `1px solid ${BORDER_DARK}`,
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        borderColor: ACCENT_GREEN,
                        boxShadow: `0 0 20px ${ACCENT_GREEN}33`,
                      },
                    }}>
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <Box>
                            <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.875rem', opacity: 0.7, marginBottom: '8px' }}>
                              {item.name}
                            </Typography>
                            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px' }}>
                              {item.value}
                            </Typography>
                            <Chip
                              label={`${item.forecast}`}
                              size="small"
                              icon={getTrendIcon(item.trend)}
                              sx={{
                                ...getChipColor(item.trend),
                                fontWeight: 'bold',
                                marginBottom: '8px',
                              }}
                            />
                            <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.75rem', opacity: 0.6 }}>
                              Confidence: {item.confidence}%
                            </Typography>
                          </Box>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Tabs for detailed analysis */}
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
              <Tab label="Charts & Trends" />
              <Tab label="Detailed Data" />
              <Tab label="Scenario Analysis" />
            </Tabs>
          </Box>

          {/* Section 2: Charts & Trends */}
          {tabValue === 0 && (
            <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              📊 Charts & Trend Analysis
            </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    {activeSection === 'countries' && (
                      <BarChartComponent
                        title="GDP Growth by Country"
                        data={gdpGrowthData}
                        dataKey="gdp"
                        xAxisKey="country"
                        height={350}
                      />
                    )}
                    {activeSection === 'markets' && (
                      <BarChartComponent
                        title="Market Performance"
                        data={stockMarketIndices}
                        dataKey="changePercent"
                        xAxisKey="name"
                        height={350}
                      />
                    )}
                    {activeSection === 'bonds' && (
                      <BarChartComponent
                        title="Bond Yields by Country"
                        data={bondYields}
                        dataKey="yield"
                        xAxisKey="country"
                        height={350}
                      />
                    )}
                    {activeSection === 'housing' && (
                      <BarChartComponent
                        title="Housing Price Changes"
                        data={housingData}
                        dataKey="change"
                        xAxisKey="country"
                        height={350}
                      />
                    )}
                  </motion.div>
                </Grid>
                <Grid item xs={12} md={6}>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <LineChartComponent
                      title="12-Month Trend"
                      data={historicalChartData}
                      dataKey={activeSection === 'countries' ? 'gdp' : activeSection === 'markets' ? 'value' : 'gdp'}
                      xAxisKey="date"
                      height={350}
                    />
                  </motion.div>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Section 3: Detailed Data */}
          {tabValue === 1 && (
            <Box sx={{ marginBottom: '32px' }}>
              <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
                📋 Detailed Data & Metrics
              </Typography>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <DataTable
                  title={`${currentSection.title} - Detailed Metrics`}
                  columns={vizData.columns}
                  rows={vizData.tableData}
                  height={400}
                />
              </motion.div>
            </Box>
          )}

          {/* Section 4: Scenario Analysis */}
          {tabValue === 2 && (
            <Box sx={{ marginBottom: '32px' }}>
              <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
                🎯 Scenario Analysis & Modeling
              </Typography>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Card sx={{
                  backgroundColor: CARD_DARK,
                  borderRadius: '12px',
                  border: `1px solid ${BORDER_DARK}`,
                  padding: '24px',
                }}>
                  <Typography sx={{ color: TEXT_LIGHT, fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '16px' }}>
                    Scenario Analysis - {currentSection.title}
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6} md={3}>
                      <InfoCard
                        title="Base Case"
                        value="65%"
                        description="Most likely outcome"
                        icon={TrendingUpIcon}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <InfoCard
                        title="Bull Case"
                        value="20%"
                        description="Optimistic scenario"
                        icon={TrendingUpIcon}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <InfoCard
                        title="Bear Case"
                        value="10%"
                        description="Pessimistic scenario"
                        icon={TrendingDownIcon}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                      <InfoCard
                        title="Stress Case"
                        value="5%"
                        description="Extreme scenario"
                        icon={TrendingDownIcon}
                      />
                    </Grid>
                  </Grid>
                  <Box sx={{ marginTop: '24px', padding: '16px', backgroundColor: BORDER_DARK, borderRadius: '8px' }}>
                    <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.95rem' }}>
                      <strong>Analysis Summary:</strong> Based on current market conditions and economic indicators, the {currentSection.title.toLowerCase()} shows a {currentSection.data[0].forecast.toLowerCase()} outlook. Key drivers include geopolitical factors, monetary policy, and market sentiment. Recommended portfolio allocation adjustments should be made based on individual risk tolerance and investment horizon.
                    </Typography>
                  </Box>
                </Card>
              </motion.div>
            </Box>
          )}

          {/* Section 5: Quick Stats */}
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              ℹ️ Quick Statistics
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Average Confidence"
                  value={(currentSection.data.reduce((sum, d) => sum + d.confidence, 0) / currentSection.data.length).toFixed(0)}
                  unit="%"
                  change="+2.5"
                  changePercent="1.2"
                  icon={TrendingUpIcon}
                  isPositive={true}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Bullish Signals"
                  value={currentSection.data.filter(d => d.trend === 'up').length}
                  unit="metrics"
                  change={`+${currentSection.data.filter(d => d.trend === 'up').length}`}
                  changePercent="25"
                  icon={TrendingUpIcon}
                  isPositive={true}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Bearish Signals"
                  value={currentSection.data.filter(d => d.trend === 'down').length}
                  unit="metrics"
                  change={`-${currentSection.data.filter(d => d.trend === 'down').length}`}
                  changePercent="15"
                  icon={TrendingDownIcon}
                  isPositive={false}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <StatCard
                  title="Neutral Signals"
                  value={currentSection.data.filter(d => d.trend === 'flat').length}
                  unit="metrics"
                  change={`+${currentSection.data.filter(d => d.trend === 'flat').length}`}
                  changePercent="10"
                  icon={TrendingUpIcon}
                  isPositive={true}
                />
              </Grid>
            </Grid>
          </Box>

          {/* Section 6: Recommendations */}
          <Box sx={{ marginBottom: '32px' }}>
            <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
              💡 Investment Recommendations
            </Typography>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card sx={{
                backgroundColor: CARD_DARK,
                borderRadius: '12px',
                border: `1px solid ${BORDER_DARK}`,
                padding: '24px',
              }}>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography sx={{ color: ACCENT_GREEN, fontWeight: 'bold', marginBottom: '8px' }}>
                      ✓ Recommended Actions
                    </Typography>
                    <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.95rem', lineHeight: '1.6' }}>
                      • Increase exposure to {activeSection === 'countries' ? 'developed markets' : activeSection === 'markets' ? 'defensive sectors' : activeSection === 'bonds' ? 'government bonds' : 'residential properties'}<br/>
                      • Monitor key economic indicators closely<br/>
                      • Rebalance portfolio quarterly<br/>
                      • Consider hedging strategies
                    </Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography sx={{ color: '#ff6b6b', fontWeight: 'bold', marginBottom: '8px' }}>
                      ⚠ Risk Factors
                    </Typography>
                    <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.95rem', lineHeight: '1.6' }}>
                      • Geopolitical tensions<br/>
                      • Interest rate volatility<br/>
                      • Inflation persistence<br/>
                      • Currency fluctuations
                    </Typography>
                  </Grid>
                </Grid>
              </Card>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
