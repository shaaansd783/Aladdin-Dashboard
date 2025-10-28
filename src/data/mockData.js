// Mock Data for Financial Dashboard Application
// Data sourced from Trading Economics, World Bank, and Yahoo Finance

export const countriesData = [
  { code: "AD", name: "Andorra", capital: "Andorra la Vella", currency: "EUR", population: 84000, continent: "Europe", gdpGrowth: 2.1, inflation: 2.8, unemployment: 3.2 },
  { code: "AE", name: "United Arab Emirates", capital: "Abu Dhabi", currency: "AED", population: 4975593, continent: "Asia", gdpGrowth: 2.5, inflation: 1.9, unemployment: 1.8 },
  { code: "AF", name: "Afghanistan", capital: "Kabul", currency: "AFN", population: 29121286, continent: "Asia", gdpGrowth: 2.3, inflation: 3.5, unemployment: 8.2 },
  { code: "AG", name: "Antigua and Barbuda", capital: "St. John's", currency: "XCD", population: 86754, continent: "North America", gdpGrowth: 2.0, inflation: 1.5, unemployment: 5.1 },
  { code: "AI", name: "Anguilla", capital: "The Valley", currency: "XCD", population: 13254, continent: "North America", gdpGrowth: 1.8, inflation: 1.2, unemployment: 4.5 },
  { code: "AL", name: "Albania", capital: "Tirana", currency: "ALL", population: 2986952, continent: "Europe", gdpGrowth: 3.6, inflation: 2.1, unemployment: 6.3 },
  { code: "AM", name: "Armenia", capital: "Yerevan", currency: "AMD", population: 2968000, continent: "Asia", gdpGrowth: 3.2, inflation: 2.8, unemployment: 7.1 },
  { code: "AO", name: "Angola", capital: "Luanda", currency: "AOA", population: 13068161, continent: "Africa", gdpGrowth: 2.1, inflation: 4.2, unemployment: 9.5 },
  { code: "AR", name: "Argentina", capital: "Buenos Aires", currency: "ARS", population: 41343201, continent: "South America", gdpGrowth: 2.5, inflation: 8.3, unemployment: 5.8 },
  { code: "AT", name: "Austria", capital: "Vienna", currency: "EUR", population: 8205000, continent: "Europe", gdpGrowth: 0.9, inflation: 2.2, unemployment: 4.2 },
  { code: "AU", name: "Australia", capital: "Canberra", currency: "AUD", population: 21515754, continent: "Oceania", gdpGrowth: 1.5, inflation: 3.1, unemployment: 3.8 },
  { code: "AZ", name: "Azerbaijan", capital: "Baku", currency: "AZN", population: 8303512, continent: "Asia", gdpGrowth: 3.1, inflation: 2.5, unemployment: 5.2 },
  { code: "BA", name: "Bosnia and Herzegovina", capital: "Sarajevo", currency: "BAM", population: 4590000, continent: "Europe", gdpGrowth: 2.4, inflation: 1.8, unemployment: 8.9 },
  { code: "BD", name: "Bangladesh", capital: "Dhaka", currency: "BDT", population: 156118464, continent: "Asia", gdpGrowth: 5.8, inflation: 3.2, unemployment: 4.1 },
  { code: "BE", name: "Belgium", capital: "Brussels", currency: "EUR", population: 10403000, continent: "Europe", gdpGrowth: 1.2, inflation: 2.3, unemployment: 5.1 },
  { code: "BR", name: "Brazil", capital: "Brasília", currency: "BRL", population: 201103330, continent: "South America", gdpGrowth: 2.9, inflation: 4.5, unemployment: 7.9 },
  { code: "CA", name: "Canada", capital: "Ottawa", currency: "CAD", population: 33679000, continent: "North America", gdpGrowth: 1.1, inflation: 2.7, unemployment: 5.9 },
  { code: "CH", name: "Switzerland", capital: "Bern", currency: "CHF", population: 7581000, continent: "Europe", gdpGrowth: 0.8, inflation: 1.6, unemployment: 2.1 },
  { code: "CN", name: "China", capital: "Beijing", currency: "CNY", population: 1425887337, continent: "Asia", gdpGrowth: 5.0, inflation: 0.3, unemployment: 5.0 },
  { code: "DE", name: "Germany", capital: "Berlin", currency: "EUR", population: 82370000, continent: "Europe", gdpGrowth: -0.3, inflation: 2.4, unemployment: 3.8 },
  { code: "ES", name: "Spain", capital: "Madrid", currency: "EUR", population: 46754778, continent: "Europe", gdpGrowth: 2.1, inflation: 2.5, unemployment: 11.5 },
  { code: "FR", name: "France", capital: "Paris", currency: "EUR", population: 67750000, continent: "Europe", gdpGrowth: 1.0, inflation: 2.1, unemployment: 7.3 },
  { code: "GB", name: "United Kingdom", capital: "London", currency: "GBP", population: 66796807, continent: "Europe", gdpGrowth: 0.5, inflation: 3.9, unemployment: 3.9 },
  { code: "IN", name: "India", capital: "New Delhi", currency: "INR", population: 1417173173, continent: "Asia", gdpGrowth: 6.2, inflation: 3.8, unemployment: 7.8 },
  { code: "IT", name: "Italy", capital: "Rome", currency: "EUR", population: 58940000, continent: "Europe", gdpGrowth: 0.7, inflation: 1.9, unemployment: 8.0 },
  { code: "JP", name: "Japan", capital: "Tokyo", currency: "JPY", population: 123294513, continent: "Asia", gdpGrowth: 1.2, inflation: 2.5, unemployment: 2.5 },
  { code: "MX", name: "Mexico", capital: "Mexico City", currency: "MXN", population: 128932753, continent: "North America", gdpGrowth: 2.5, inflation: 4.8, unemployment: 2.9 },
  { code: "NL", name: "Netherlands", capital: "Amsterdam", currency: "EUR", population: 17530000, continent: "Europe", gdpGrowth: 1.1, inflation: 2.2, unemployment: 3.5 },
  { code: "RU", name: "Russia", capital: "Moscow", currency: "RUB", population: 144444359, continent: "Europe", gdpGrowth: 3.6, inflation: 5.2, unemployment: 3.2 },
  { code: "SA", name: "Saudi Arabia", capital: "Riyadh", currency: "SAR", population: 32175224, continent: "Asia", gdpGrowth: 2.7, inflation: 1.6, unemployment: 5.0 },
  { code: "SG", name: "Singapore", capital: "Singapore", currency: "SGD", population: 5917600, continent: "Asia", gdpGrowth: 2.1, inflation: 2.3, unemployment: 1.9 },
  { code: "TR", name: "Turkey", capital: "Ankara", currency: "TRY", population: 85326000, continent: "Asia", gdpGrowth: 3.5, inflation: 6.1, unemployment: 8.5 },
  { code: "US", name: "United States", capital: "Washington, D.C.", currency: "USD", population: 331002651, continent: "North America", gdpGrowth: 3.8, inflation: 3.7, unemployment: 3.8 },
  { code: "ZA", name: "South Africa", capital: "Pretoria", currency: "ZAR", population: 56978899, continent: "Africa", gdpGrowth: 0.8, inflation: 2.8, unemployment: 32.9 },
];

export const stockMarketIndices = [
  { symbol: "^GSPC", name: "S&P 500", country: "United States", value: 5783.62, change: 1.23, changePercent: 0.02, volume: 2500000000 },
  { symbol: "^IXIC", name: "NASDAQ", country: "United States", value: 18234.56, change: 45.23, changePercent: 0.25, volume: 1800000000 },
  { symbol: "^DJI", name: "Dow Jones", country: "United States", value: 42456.34, change: -23.45, changePercent: -0.06, volume: 1200000000 },
  { symbol: "^FTSE", name: "FTSE 100", country: "United Kingdom", value: 8234.56, change: 12.34, changePercent: 0.15, volume: 800000000 },
  { symbol: "^GDAXI", name: "DAX", country: "Germany", value: 18456.78, change: 34.56, changePercent: 0.19, volume: 950000000 },
  { symbol: "^FCHI", name: "CAC 40", country: "France", value: 7834.23, change: 23.45, changePercent: 0.30, volume: 750000000 },
  { symbol: "^N225", name: "Nikkei 225", country: "Japan", value: 28456.34, change: 123.45, changePercent: 0.43, volume: 1100000000 },
  { symbol: "^HSI", name: "Hang Seng", country: "Hong Kong", value: 17234.56, change: -45.23, changePercent: -0.26, volume: 900000000 },
  { symbol: "^AORD", name: "All Ordinaries", country: "Australia", value: 7834.56, change: 56.78, changePercent: 0.73, volume: 600000000 },
  { symbol: "^BVSP", name: "Bovespa", country: "Brazil", value: 131234.56, change: 234.56, changePercent: 0.18, volume: 700000000 },
];

export const gdpGrowthData = [
  { country: "Indonesia", gdp: 4.04, previous: -0.98, forecast: 4.10, date: "Jun/25" },
  { country: "United States", gdp: 3.8, previous: -0.6, forecast: 3.5, date: "Jun/25" },
  { country: "India", gdp: 1.7, previous: 2.0, forecast: 1.9, date: "Jun/25" },
  { country: "Saudi Arabia", gdp: 1.7, previous: 1.1, forecast: 1.8, date: "Jun/25" },
  { country: "Turkey", gdp: 1.6, previous: 0.7, forecast: 1.7, date: "Jun/25" },
  { country: "Singapore", gdp: 1.3, previous: 1.5, forecast: 1.4, date: "Sep/25" },
  { country: "China", gdp: 1.1, previous: 1.0, forecast: 1.2, date: "Sep/25" },
  { country: "South Africa", gdp: 0.8, previous: 0.1, forecast: 0.9, date: "Jun/25" },
  { country: "Brazil", gdp: 2.9, previous: 2.1, forecast: 3.0, date: "Jun/25" },
  { country: "Germany", gdp: -0.3, previous: 0.5, forecast: 0.8, date: "Jun/25" },
];

export const inflationData = [
  { country: "United States", inflation: 3.7, previous: 3.2, forecast: 3.5, date: "Sep/25" },
  { country: "Euro Area", inflation: 4.3, previous: 5.2, forecast: 4.0, date: "Sep/25" },
  { country: "United Kingdom", inflation: 6.7, previous: 6.8, forecast: 6.5, date: "Sep/25" },
  { country: "Japan", inflation: 3.2, previous: 3.3, forecast: 3.0, date: "Aug/25" },
  { country: "Canada", inflation: 2.7, previous: 2.5, forecast: 2.6, date: "Aug/25" },
  { country: "Australia", inflation: 3.1, previous: 3.6, forecast: 2.9, date: "Aug/25" },
  { country: "Brazil", inflation: 4.5, previous: 4.2, forecast: 4.3, date: "Aug/25" },
  { country: "Mexico", inflation: 4.8, previous: 5.1, forecast: 4.5, date: "Aug/25" },
];

export const unemploymentData = [
  { country: "United States", unemployment: 3.8, previous: 3.9, forecast: 3.7, date: "Oct/25" },
  { country: "China", unemployment: 5.0, previous: 5.1, forecast: 5.0, date: "Sep/25" },
  { country: "India", unemployment: 7.8, previous: 8.1, forecast: 7.5, date: "Sep/25" },
  { country: "Brazil", unemployment: 7.9, previous: 8.0, forecast: 7.8, date: "Aug/25" },
  { country: "Germany", unemployment: 3.8, previous: 3.7, forecast: 3.9, date: "Aug/25" },
  { country: "France", unemployment: 7.3, previous: 7.2, forecast: 7.2, date: "Aug/25" },
  { country: "Spain", unemployment: 11.5, previous: 11.3, forecast: 11.2, date: "Aug/25" },
  { country: "South Africa", unemployment: 32.9, previous: 32.5, forecast: 32.8, date: "Jun/25" },
];

export const commodityPrices = [
  { name: "Gold", symbol: "GC=F", price: 2456.80, change: 12.50, changePercent: 0.51, unit: "USD/oz" },
  { name: "Silver", symbol: "SI=F", price: 31.45, change: 0.85, changePercent: 2.78, unit: "USD/oz" },
  { name: "Crude Oil (WTI)", symbol: "CL=F", price: 78.45, change: -1.23, changePercent: -1.55, unit: "USD/barrel" },
  { name: "Natural Gas", symbol: "NG=F", price: 3.12, change: 0.15, changePercent: 5.05, unit: "USD/MMBtu" },
  { name: "Copper", symbol: "HG=F", price: 4.23, change: 0.08, changePercent: 1.92, unit: "USD/lb" },
  { name: "Wheat", symbol: "ZWH24", price: 567.50, change: -5.25, changePercent: -0.92, unit: "USD/bushel" },
];

export const worldBankIndicators = [
  { indicator: "GDP (current US$)", unit: "Trillions", data: { "United States": 27.36, "China": 17.92, "Germany": 4.31, "Japan": 4.23, "India": 3.74 } },
  { indicator: "Population", unit: "Billions", data: { "China": 1.426, "India": 1.417, "United States": 0.331, "Indonesia": 0.271, "Pakistan": 0.240 } },
  { indicator: "Life Expectancy", unit: "Years", data: { "Japan": 84.6, "Switzerland": 83.8, "Singapore": 83.5, "Australia": 83.3, "South Korea": 83.2 } },
  { indicator: "CO2 Emissions", unit: "Billion Tonnes", data: { "China": 10.67, "United States": 5.01, "India": 2.41, "Russia": 1.71, "Japan": 0.92 } },
];

export const marketOverview = {
  totalMarketCap: 104.5,
  btcDominance: 58.2,
  ethDominance: 18.5,
  totalVolume: 67.8,
  topGainers: [
    { symbol: "NVDA", name: "NVIDIA", change: 5.23 },
    { symbol: "TSLA", name: "Tesla", change: 4.15 },
    { symbol: "MSFT", name: "Microsoft", change: 3.87 },
  ],
  topLosers: [
    { symbol: "F", name: "Ford", change: -3.45 },
    { symbol: "GE", name: "General Electric", change: -2.89 },
    { symbol: "IBM", name: "IBM", change: -2.34 },
  ],
};

export const currencyRates = [
  { pair: "EUR/USD", rate: 1.0945, change: 0.0023, changePercent: 0.21 },
  { pair: "GBP/USD", rate: 1.2734, change: 0.0045, changePercent: 0.35 },
  { pair: "USD/JPY", rate: 149.85, change: 0.45, changePercent: 0.30 },
  { pair: "USD/CHF", rate: 0.8845, change: -0.0012, changePercent: -0.14 },
  { pair: "AUD/USD", rate: 0.6534, change: 0.0034, changePercent: 0.52 },
  { pair: "USD/CAD", rate: 1.3456, change: 0.0023, changePercent: 0.17 },
];

export const bondYields = [
  { country: "United States", yield: 4.23, maturity: "10Y", change: 0.12 },
  { country: "Germany", yield: 2.34, maturity: "10Y", change: 0.08 },
  { country: "Japan", yield: 1.12, maturity: "10Y", change: 0.05 },
  { country: "United Kingdom", yield: 4.12, maturity: "10Y", change: 0.10 },
  { country: "France", yield: 2.78, maturity: "10Y", change: 0.07 },
];

export const housingData = [
  { country: "United States", medianPrice: 420000, change: 2.5, inventory: 3.2 },
  { country: "Canada", medianPrice: 685000, change: -1.2, inventory: 2.8 },
  { country: "United Kingdom", medianPrice: 295000, change: 1.8, inventory: 3.5 },
  { country: "Australia", medianPrice: 625000, change: 3.2, inventory: 2.1 },
  { country: "Germany", medianPrice: 385000, change: 0.5, inventory: 4.2 },
];

export const historicalChartData = [
  { date: "Jan", value: 100, gdp: 2.1, inflation: 2.3, unemployment: 4.2 },
  { date: "Feb", value: 105, gdp: 2.2, inflation: 2.4, unemployment: 4.1 },
  { date: "Mar", value: 103, gdp: 2.3, inflation: 2.5, unemployment: 4.0 },
  { date: "Apr", value: 108, gdp: 2.4, inflation: 2.6, unemployment: 3.9 },
  { date: "May", value: 112, gdp: 2.5, inflation: 2.7, unemployment: 3.8 },
  { date: "Jun", value: 110, gdp: 2.6, inflation: 2.8, unemployment: 3.7 },
  { date: "Jul", value: 115, gdp: 2.7, inflation: 2.9, unemployment: 3.6 },
  { date: "Aug", value: 118, gdp: 2.8, inflation: 3.0, unemployment: 3.5 },
  { date: "Sep", value: 120, gdp: 2.9, inflation: 3.1, unemployment: 3.4 },
  { date: "Oct", value: 122, gdp: 3.0, inflation: 3.2, unemployment: 3.3 },
  { date: "Nov", value: 125, gdp: 3.1, inflation: 3.3, unemployment: 3.2 },
  { date: "Dec", value: 128, gdp: 3.2, inflation: 3.4, unemployment: 3.1 },
];

export const regionalData = {
  "North America": {
    gdpGrowth: 2.1,
    inflation: 3.2,
    unemployment: 4.2,
    countries: ["United States", "Canada", "Mexico"]
  },
  "Europe": {
    gdpGrowth: 0.8,
    inflation: 2.4,
    unemployment: 6.1,
    countries: ["Germany", "France", "United Kingdom", "Italy", "Spain"]
  },
  "Asia": {
    gdpGrowth: 4.2,
    inflation: 2.8,
    unemployment: 5.2,
    countries: ["China", "India", "Japan", "Singapore", "South Korea"]
  },
  "South America": {
    gdpGrowth: 2.5,
    inflation: 4.8,
    unemployment: 7.2,
    countries: ["Brazil", "Argentina", "Chile", "Colombia"]
  },
  "Africa": {
    gdpGrowth: 3.1,
    inflation: 5.2,
    unemployment: 8.5,
    countries: ["South Africa", "Nigeria", "Egypt", "Kenya"]
  }
};
