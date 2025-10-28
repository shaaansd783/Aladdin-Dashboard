import React, { useState, useRef, useEffect } from 'react';
import { Box, Grid, Typography, Container, TextField, Button, Paper, Divider, Card, CardContent, IconButton, Chip } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import ClearIcon from '@mui/icons-material/Clear';
import {
  StatCard,
  BarChartComponent,
  LineChartComponent,
  DataTable,
  InfoCard,
} from '../components/DataVisualizationComponents';
import {
  gdpGrowthData,
  inflationData,
  stockMarketIndices,
  historicalChartData,
} from '../data/mockData';

const PRIMARY_DARK = '#0d1a12';
const CARD_DARK = '#16211e';
const BORDER_DARK = '#2e403d';
const ACCENT_GREEN = '#40E0D0';
const TEXT_LIGHT = '#e8fdf0';

// Sample AI responses for different queries
const aiResponses = {
  gdp: "Based on current data, the global GDP growth rate averages 2.8%. Indonesia leads with 4.04% growth, while Germany shows a slight contraction at -0.3%. The forecast suggests stabilization around 3% for most major economies.",
  inflation: "Global inflation has moderated to an average of 3.2%. The US inflation stands at 3.7%, while the Euro Area is at 4.3%. Central banks are maintaining elevated interest rates to combat persistent inflationary pressures.",
  markets: "Global stock markets show mixed performance. The NASDAQ leads with a 0.25% gain, while the Hang Seng is down 0.26%. Market volatility remains elevated due to geopolitical tensions and interest rate uncertainty.",
  commodities: "Gold prices have surged 0.51% to $2,456.80/oz, reflecting safe-haven demand. Crude oil is down 1.55% to $78.45/barrel due to demand concerns. Natural gas has gained 5.05% amid seasonal demand.",
  unemployment: "Unemployment rates vary significantly by region. South Africa faces the highest rate at 32.9%, while Singapore has the lowest at 1.9%. Developed economies show relatively stable employment with rates between 3-8%.",
  forecast: "Economic forecasts for Q4 2025 suggest continued moderate growth with persistent inflation. The Fed is expected to maintain rates, while ECB may consider cuts. Emerging markets show stronger growth prospects at 4-5%.",
};

const AladdinAIPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Hello! I\'m Aladdin AI, your financial analysis assistant. I can help you understand global economic trends, market data, and provide insights based on Trading Economics, World Bank, and Yahoo Finance data. Ask me anything about GDP, inflation, stock markets, commodities, or economic forecasts!',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      sender: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response delay
    setTimeout(() => {
      const lowerInput = inputValue.toLowerCase();
      let aiResponse = "I can help with that! Please ask me about GDP growth, inflation rates, stock market performance, commodity prices, unemployment data, or economic forecasts.";

      if (lowerInput.includes('gdp')) aiResponse = aiResponses.gdp;
      else if (lowerInput.includes('inflation')) aiResponse = aiResponses.inflation;
      else if (lowerInput.includes('market') || lowerInput.includes('stock')) aiResponse = aiResponses.markets;
      else if (lowerInput.includes('commodity') || lowerInput.includes('gold') || lowerInput.includes('oil')) aiResponse = aiResponses.commodities;
      else if (lowerInput.includes('unemployment') || lowerInput.includes('employment')) aiResponse = aiResponses.unemployment;
      else if (lowerInput.includes('forecast') || lowerInput.includes('outlook')) aiResponse = aiResponses.forecast;

      const aiMessage = {
        id: messages.length + 2,
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsLoading(false);
    }, 800);
  };

  const handleClearChat = () => {
    setMessages([messages[0]]);
  };

  const suggestedQueries = [
    'What is the current global GDP growth?',
    'Tell me about inflation trends',
    'How are stock markets performing?',
    'What about commodity prices?',
    'What is the unemployment situation?',
    'What are the economic forecasts?',
  ];

  const handleSuggestedQuery = (query) => {
    setInputValue(query);
  };

  // Prepare data for visualizations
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

  return (
    <Box sx={{ backgroundColor: PRIMARY_DARK, minHeight: '100vh', padding: '24px 0' }}>
      <Container maxWidth="xl">
        {/* Page Header */}
        <Box sx={{ marginBottom: '32px' }}>
          <Typography sx={{ color: TEXT_LIGHT, fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>
            🤖 Aladdin AI - Financial Assistant
          </Typography>
          <Typography sx={{ color: TEXT_LIGHT, opacity: 0.7 }}>
            Intelligent analysis of global economic data and market trends
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Chat Section */}
          <Grid item xs={12} md={7}>
            <Card sx={{ backgroundColor: CARD_DARK, borderRadius: '12px', border: `1px solid ${BORDER_DARK}`, height: '700px', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', padding: '16px' }}>
                {messages.map((message) => (
                  <Box
                    key={message.id}
                    sx={{
                      display: 'flex',
                      justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                      gap: '8px',
                      marginBottom: '12px',
                    }}
                  >
                    {message.sender === 'ai' && (
                      <SmartToyIcon sx={{ color: ACCENT_GREEN, marginTop: '4px' }} />
                    )}
                    <Paper
                      sx={{
                        backgroundColor: message.sender === 'user' ? ACCENT_GREEN : BORDER_DARK,
                        color: message.sender === 'user' ? PRIMARY_DARK : TEXT_LIGHT,
                        padding: '12px 16px',
                        borderRadius: '12px',
                        maxWidth: '70%',
                        wordWrap: 'break-word',
                      }}
                    >
                      <Typography sx={{ fontSize: '0.95rem' }}>
                        {message.text}
                      </Typography>
                      <Typography sx={{ fontSize: '0.7rem', opacity: 0.6, marginTop: '4px' }}>
                        {message.timestamp.toLocaleTimeString()}
                      </Typography>
                    </Paper>
                    {message.sender === 'user' && (
                      <PersonIcon sx={{ color: ACCENT_GREEN, marginTop: '4px' }} />
                    )}
                  </Box>
                ))}
                {isLoading && (
                  <Box sx={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <SmartToyIcon sx={{ color: ACCENT_GREEN }} />
                    <Typography sx={{ color: TEXT_LIGHT, fontSize: '0.9rem' }}>
                      Aladdin is thinking...
                    </Typography>
                  </Box>
                )}
                <div ref={messagesEndRef} />
              </CardContent>

              <Divider sx={{ borderColor: BORDER_DARK }} />

              {/* Input Area */}
              <Box sx={{ padding: '16px', display: 'flex', gap: '8px' }}>
                <TextField
                  fullWidth
                  placeholder="Ask about economic data, markets, or forecasts..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  disabled={isLoading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      color: TEXT_LIGHT,
                      '& fieldset': { borderColor: BORDER_DARK },
                      '&:hover fieldset': { borderColor: ACCENT_GREEN },
                    },
                  }}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  sx={{
                    backgroundColor: ACCENT_GREEN,
                    color: PRIMARY_DARK,
                    '&:hover': { backgroundColor: '#5fd98f' },
                    padding: '12px 16px',
                  }}
                >
                  <SendIcon />
                </Button>
                <IconButton
                  onClick={handleClearChat}
                  sx={{ color: ACCENT_GREEN }}
                >
                  <ClearIcon />
                </IconButton>
              </Box>
            </Card>
          </Grid>

          {/* Right Sidebar */}
          <Grid item xs={12} md={5}>
            {/* Suggested Queries */}
            <Box sx={{ marginBottom: '24px' }}>
              <Typography sx={{ color: ACCENT_GREEN, fontSize: '1rem', fontWeight: 'bold', marginBottom: '12px' }}>
                💡 Suggested Queries
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {suggestedQueries.map((query, idx) => (
                  <Button
                    key={idx}
                    onClick={() => handleSuggestedQuery(query)}
                    sx={{
                      textAlign: 'left',
                      color: TEXT_LIGHT,
                      border: `1px solid ${BORDER_DARK}`,
                      padding: '12px',
                      borderRadius: '8px',
                      '&:hover': {
                        backgroundColor: BORDER_DARK,
                        borderColor: ACCENT_GREEN,
                      },
                      justifyContent: 'flex-start',
                    }}
                  >
                    {query}
                  </Button>
                ))}
              </Box>
            </Box>

            {/* Quick Stats */}
            <Box>
              <Typography sx={{ color: ACCENT_GREEN, fontSize: '1rem', fontWeight: 'bold', marginBottom: '12px' }}>
                📊 Quick Stats
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <StatCard
                  title="Global Avg GDP"
                  value={(gdpGrowthData.reduce((sum, d) => sum + d.gdp, 0) / gdpGrowthData.length).toFixed(2)}
                  unit="%"
                  change="+0.3"
                  changePercent="2.1"
                  isPositive={true}
                />
                <StatCard
                  title="Global Avg Inflation"
                  value={(inflationData.reduce((sum, d) => sum + d.inflation, 0) / inflationData.length).toFixed(2)}
                  unit="%"
                  change="+0.1"
                  changePercent="0.8"
                  isPositive={false}
                />
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Section 2: Economic Data Analysis */}
        <Box sx={{ marginTop: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📈 Economic Data Analysis
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Top GDP Growth Countries"
                data={gdpGrowthData.slice(0, 8)}
                dataKey="gdp"
                xAxisKey="country"
                height={300}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <BarChartComponent
                title="Inflation Rates"
                data={inflationData.slice(0, 8)}
                dataKey="inflation"
                xAxisKey="country"
                height={300}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 3: Data Tables */}
        <Box sx={{ marginTop: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            📋 Key Economic Indicators
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <DataTable
                title="GDP Growth Forecast"
                columns={['Country', 'GDP Growth', 'Forecast']}
                rows={gdpTableRows}
                height={300}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <DataTable
                title="Inflation Forecast"
                columns={['Country', 'Inflation', 'Forecast']}
                rows={inflationTableRows}
                height={300}
              />
            </Grid>
          </Grid>
        </Box>

        {/* Section 4: Market Overview */}
        <Box sx={{ marginTop: '32px', marginBottom: '32px' }}>
          <Typography sx={{ color: ACCENT_GREEN, fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '16px' }}>
            🌍 Global Market Overview
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Data Sources"
                value="3"
                description="Trading Economics, World Bank, Yahoo Finance"
                icon={SmartToyIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Countries Tracked"
                value="195+"
                description="Global economic coverage"
                icon={SmartToyIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Market Indices"
                value={stockMarketIndices.length}
                description="Global stock exchanges"
                icon={SmartToyIcon}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <InfoCard
                title="Update Frequency"
                value="Real-time"
                description="Live market data"
                icon={SmartToyIcon}
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AladdinAIPage;
