import axios from 'axios';

// API Keys
const ALPHA_VANTAGE_API_KEY = 'S85IMLZAI3G8H0LD';
const FINNHUB_API_KEY = 'd3vd271r01qt2ctp797gd3vd271r01qt2ctp7980';
const FRED_API_KEY = '5991990d0ca5fc6d63fed48b6ddffe67';

// Alpha Vantage API functions
export const fetchStockData = async (symbol) => {
  try {
    const response = await axios.get(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`);
    return response.data['Global Quote'];
  } catch (error) {
    console.error('Error fetching stock data:', error);
    return null;
  }
};

export const fetchCommodityData = async (symbol) => {
  try {
    const response = await axios.get(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`);
    return response.data['Global Quote'];
  } catch (error) {
    console.error('Error fetching commodity data:', error);
    return null;
  }
};

export const fetchForexData = async (fromCurrency, toCurrency) => {
  try {
    const response = await axios.get(`https://www.alphavantage.co/query?function=CURRENCY_EXCHANGE_RATE&from_currency=${fromCurrency}&to_currency=${toCurrency}&apikey=${ALPHA_VANTAGE_API_KEY}`);
    return response.data['Realtime Currency Exchange Rate'];
  } catch (error) {
    console.error('Error fetching forex data:', error);
    return null;
  }
};

// Finnhub API functions
export const fetchFinnhubStockData = async (symbol) => {
  try {
    const response = await axios.get(`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Finnhub stock data:', error);
    return null;
  }
};

// FRED API functions
export const fetchFredData = async (seriesId) => {
  try {
    const response = await axios.get(`https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=${FRED_API_KEY}&file_type=json&limit=1&sort_order=desc`);
    return response.data.observations[0];
  } catch (error) {
    console.error('Error fetching FRED data:', error);
    return null;
  }
};

// Combined data fetching functions
export const fetchStockMarketIndices = async () => {
  const indices = [
    { symbol: 'SPY', name: 'S&P 500', country: 'United States' },
    { symbol: 'QQQ', name: 'NASDAQ', country: 'United States' },
    { symbol: 'DIA', name: 'Dow Jones', country: 'United States' },
    { symbol: 'VWCE.DE', name: 'FTSE 100', country: 'United Kingdom' },
    { symbol: 'EXS1.DE', name: 'DAX', country: 'Germany' },
    { symbol: 'CAC.PA', name: 'CAC 40', country: 'France' },
    { symbol: 'EWJ', name: 'Nikkei 225', country: 'Japan' },
    { symbol: 'EWH', name: 'Hang Seng', country: 'Hong Kong' },
    { symbol: 'VAW.AX', name: 'All Ordinaries', country: 'Australia' },
    { symbol: 'EWZ', name: 'Bovespa', country: 'Brazil' },
  ];

  const results = await Promise.all(indices.map(async (index) => {
    const data = await fetchStockData(index.symbol);
    if (data) {
      return {
        symbol: index.symbol,
        name: index.name,
        country: index.country,
        value: parseFloat(data['05. price']),
        change: parseFloat(data['09. change']),
        changePercent: parseFloat(data['10. change percent'].replace('%', '')),
        volume: parseInt(data['06. volume']),
      };
    }
    return null;
  }));

  return results.filter(item => item !== null);
};

export const fetchCommodities = async () => {
  const commodities = [
    { symbol: 'GC=F', name: 'Gold', unit: 'USD/oz' },
    { symbol: 'SI=F', name: 'Silver', unit: 'USD/oz' },
    { symbol: 'CL=F', name: 'Crude Oil (WTI)', unit: 'USD/barrel' },
    { symbol: 'NG=F', name: 'Natural Gas', unit: 'USD/MMBtu' },
    { symbol: 'HG=F', name: 'Copper', unit: 'USD/lb' },
    { symbol: 'ZW=F', name: 'Wheat', unit: 'USD/bushel' },
  ];

  const results = await Promise.all(commodities.map(async (commodity) => {
    const data = await fetchCommodityData(commodity.symbol);
    if (data) {
      return {
        name: commodity.name,
        symbol: commodity.symbol,
        price: parseFloat(data['05. price']),
        change: parseFloat(data['09. change']),
        changePercent: parseFloat(data['10. change percent'].replace('%', '')),
        unit: commodity.unit,
      };
    }
    return null;
  }));

  return results.filter(item => item !== null);
};

export const fetchCurrencyRates = async () => {
  const pairs = [
    { from: 'EUR', to: 'USD', pair: 'EUR/USD' },
    { from: 'GBP', to: 'USD', pair: 'GBP/USD' },
    { from: 'USD', to: 'JPY', pair: 'USD/JPY' },
    { from: 'USD', to: 'CHF', pair: 'USD/CHF' },
    { from: 'AUD', to: 'USD', pair: 'AUD/USD' },
    { from: 'USD', to: 'CAD', pair: 'USD/CAD' },
  ];

  const results = await Promise.all(pairs.map(async (pair) => {
    const data = await fetchForexData(pair.from, pair.to);
    if (data) {
      return {
        pair: pair.pair,
        rate: parseFloat(data['5. Exchange Rate']),
        change: parseFloat(data['9. Ask Price']) - parseFloat(data['5. Exchange Rate']), // Approximate change
        changePercent: 0, // Would need historical data for accurate percentage
      };
    }
    return null;
  }));

  return results.filter(item => item !== null);
};

export const fetchEconomicIndicators = async () => {
  // GDP Growth (quarterly)
  const gdpData = await fetchFredData('GDP');
  const gdpGrowth = gdpData ? parseFloat(gdpData.value) : 0;

  // Inflation (CPI)
  const inflationData = await fetchFredData('CPIAUCSL');
  const inflation = inflationData ? parseFloat(inflationData.value) : 0;

  // Unemployment
  const unemploymentData = await fetchFredData('UNRATE');
  const unemployment = unemploymentData ? parseFloat(unemploymentData.value) : 0;

  return {
    gdpGrowth,
    inflation,
    unemployment,
  };
};
