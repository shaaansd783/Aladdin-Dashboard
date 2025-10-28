import { useState, useEffect, useCallback } from 'react';
import {
  fetchStockMarketIndices,
  fetchCommodities,
  fetchCurrencyRates,
  fetchEconomicIndicators
} from '../services/apiService';

export const useRealTimeData = (dataType, refreshInterval = 60000) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let result;
      switch (dataType) {
        case 'stockIndices':
          result = await fetchStockMarketIndices();
          break;
        case 'commodities':
          result = await fetchCommodities();
          break;
        case 'currencyRates':
          result = await fetchCurrencyRates();
          break;
        case 'economicIndicators':
          result = await fetchEconomicIndicators();
          break;
        default:
          throw new Error(`Unknown data type: ${dataType}`);
      }

      setData(result);
    } catch (err) {
      setError(err.message);
      console.error(`Error fetching ${dataType}:`, err);
    } finally {
      setLoading(false);
    }
  }, [dataType]);

  useEffect(() => {
    fetchData();

    if (refreshInterval > 0) {
      const interval = setInterval(fetchData, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [fetchData, refreshInterval]);

  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
};
