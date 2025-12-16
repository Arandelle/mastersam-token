import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import MiniLineChart from './MiniLineChart';

const { width: screenWidth } = Dimensions.get('window');

interface PriceData {
  currentPrice: number;
  priceChange24h: number;
  priceChangePercentage24h: number;
  high24h: number;
  low24h: number;
  marketCap: number;
  volume24h: number;
  lastUpdated: Date;
}

interface HistoricalData {
  prices: number[];
  timestamps: string[];
}

// Simulated price data generator for demo purposes
// In production, replace with actual API calls to CoinGecko or DexScreener
const generateMockPriceData = (): PriceData => {
  const basePrice = 0.0001;
  const volatility = 0.15;
  const randomChange = (Math.random() - 0.5) * 2 * volatility;
  const currentPrice = basePrice * (1 + randomChange);
  const priceChange = currentPrice - basePrice;
  const priceChangePercentage = (priceChange / basePrice) * 100;
  
  return {
    currentPrice,
    priceChange24h: priceChange,
    priceChangePercentage24h: priceChangePercentage + (Math.random() - 0.5) * 10,
    high24h: currentPrice * (1 + Math.random() * 0.1),
    low24h: currentPrice * (1 - Math.random() * 0.1),
    marketCap: currentPrice * 1000000000 * (0.4 + Math.random() * 0.2), // Based on circulating supply
    volume24h: 50000 + Math.random() * 150000,
    lastUpdated: new Date(),
  };
};

const generateMockHistoricalData = (): HistoricalData => {
  const prices: number[] = [];
  const timestamps: string[] = [];
  const basePrice = 0.00008;
  let currentPrice = basePrice;
  
  // Generate 7 days of hourly data (168 points)
  for (let i = 0; i < 168; i++) {
    const change = (Math.random() - 0.48) * 0.05; // Slight upward bias
    currentPrice = currentPrice * (1 + change);
    currentPrice = Math.max(currentPrice, basePrice * 0.5); // Floor
    currentPrice = Math.min(currentPrice, basePrice * 2); // Ceiling
    prices.push(currentPrice);
    
    const date = new Date();
    date.setHours(date.getHours() - (168 - i));
    timestamps.push(date.toISOString());
  }
  
  return { prices, timestamps };
};

// Format number with appropriate suffix
const formatNumber = (num: number, decimals: number = 2): string => {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(decimals)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(decimals)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(decimals)}K`;
  return `$${num.toFixed(decimals)}`;
};

const formatPrice = (price: number): string => {
  if (price < 0.00001) return `$${price.toExponential(4)}`;
  if (price < 0.001) return `$${price.toFixed(8)}`;
  if (price < 1) return `$${price.toFixed(6)}`;
  return `$${price.toFixed(4)}`;
};

export default function PriceTracker() {
  const [priceData, setPriceData] = useState<PriceData | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [countdown, setCountdown] = useState(30);

  const fetchPriceData = useCallback(async (isManual: boolean = false) => {
    if (isManual) setRefreshing(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In production, replace with actual API calls:
      // CoinGecko: https://api.coingecko.com/api/v3/coins/{id}
      // DexScreener: https://api.dexscreener.com/latest/dex/tokens/{address}
      
      const newPriceData = generateMockPriceData();
      const newHistoricalData = generateMockHistoricalData();
      
      setPriceData(newPriceData);
      setHistoricalData(newHistoricalData);
      setLastRefresh(new Date());
      setCountdown(30);
    } catch (error) {
      console.error('Error fetching price data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchPriceData();
  }, [fetchPriceData]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetchPriceData();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchPriceData]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => (prev > 0 ? prev - 1 : 30));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleManualRefresh = () => {
    fetchPriceData(true);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primaryOrange} />
          <Text style={styles.loadingText}>Loading price data...</Text>
        </View>
      </View>
    );
  }

  if (!priceData) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={48} color={COLORS.primaryRed} />
          <Text style={styles.errorText}>Failed to load price data</Text>
          <TouchableOpacity style={styles.retryButton} onPress={handleManualRefresh}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const isPositiveChange = priceData.priceChangePercentage24h >= 0;
  const changeColor = isPositiveChange ? '#27AE60' : '#E74C3C';
  const changeIcon = isPositiveChange ? 'trending-up' : 'trending-down';

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="chart-timeline-variant" size={28} color={COLORS.primaryOrange} />
          <Text style={styles.title}>Live Price Tracker</Text>
        </View>
        <TouchableOpacity
          style={[styles.refreshButton, refreshing && styles.refreshButtonDisabled]}
          onPress={handleManualRefresh}
          disabled={refreshing}
        >
          <Ionicons
            name="refresh"
            size={18}
            color={refreshing ? COLORS.lightGray : COLORS.primaryOrange}
          />
        </TouchableOpacity>
      </View>

      {/* Auto-refresh indicator */}
      <View style={styles.refreshIndicator}>
        <View style={styles.liveDot} />
        <Text style={styles.refreshText}>
          Auto-refresh in {countdown}s
        </Text>
      </View>

      {/* Main Price Card */}
      <View style={styles.mainPriceCard}>
        <View style={styles.priceHeader}>
          <View>
            <Text style={styles.tokenSymbol}>$MSAM</Text>
            <Text style={styles.tokenName}>MasterSam Token</Text>
          </View>
          <View style={[styles.changeBadge, { backgroundColor: `${changeColor}20` }]}>
            <Ionicons name={changeIcon} size={16} color={changeColor} />
            <Text style={[styles.changeText, { color: changeColor }]}>
              {isPositiveChange ? '+' : ''}{priceData.priceChangePercentage24h.toFixed(2)}%
            </Text>
          </View>
        </View>

        <Text style={styles.currentPrice}>{formatPrice(priceData.currentPrice)}</Text>
        
        <Text style={[styles.priceChange, { color: changeColor }]}>
          {isPositiveChange ? '+' : ''}{formatPrice(Math.abs(priceData.priceChange24h))} (24h)
        </Text>

        {/* Mini Chart */}
        {historicalData && (
          <View style={styles.chartContainer}>
            <Text style={styles.chartLabel}>7-Day Price History</Text>
            <MiniLineChart
              data={historicalData.prices}
              width={screenWidth - 72}
              height={120}
              showGradient={true}
            />
            <View style={styles.chartTimeLabels}>
              <Text style={styles.chartTimeLabel}>7d ago</Text>
              <Text style={styles.chartTimeLabel}>Now</Text>
            </View>
          </View>
        )}
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <Ionicons name="arrow-up" size={18} color="#27AE60" />
          </View>
          <Text style={styles.statLabel}>24h High</Text>
          <Text style={styles.statValue}>{formatPrice(priceData.high24h)}</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <Ionicons name="arrow-down" size={18} color="#E74C3C" />
          </View>
          <Text style={styles.statLabel}>24h Low</Text>
          <Text style={styles.statValue}>{formatPrice(priceData.low24h)}</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <MaterialCommunityIcons name="chart-pie" size={18} color={COLORS.primaryOrange} />
          </View>
          <Text style={styles.statLabel}>Market Cap</Text>
          <Text style={styles.statValue}>{formatNumber(priceData.marketCap)}</Text>
        </View>

        <View style={styles.statCard}>
          <View style={styles.statIconContainer}>
            <MaterialCommunityIcons name="swap-vertical" size={18} color="#3498DB" />
          </View>
          <Text style={styles.statLabel}>24h Volume</Text>
          <Text style={styles.statValue}>{formatNumber(priceData.volume24h)}</Text>
        </View>
      </View>

      {/* Last Updated */}
      <View style={styles.lastUpdated}>
        <Ionicons name="time-outline" size={14} color={COLORS.lightGray} />
        <Text style={styles.lastUpdatedText}>
          Last updated: {lastRefresh.toLocaleTimeString()}
        </Text>
      </View>

      {/* Data Source Note */}
      <View style={styles.dataSourceNote}>
        <Ionicons name="information-circle-outline" size={14} color={COLORS.lightGray} />
        <Text style={styles.dataSourceText}>
          Price data simulated for demo. Connect to DexScreener or CoinGecko API for live data.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.lightGray,
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  errorText: {
    marginTop: 12,
    fontSize: 14,
    color: COLORS.lightGray,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: COLORS.primaryRed,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: COLORS.white,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
  refreshButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(243, 156, 18, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshButtonDisabled: {
    opacity: 0.5,
  },
  refreshIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#27AE60',
  },
  refreshText: {
    fontSize: 12,
    color: COLORS.lightGray,
  },
  mainPriceCard: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tokenSymbol: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
  },
  tokenName: {
    fontSize: 13,
    color: COLORS.lightGray,
    marginTop: 2,
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  changeText: {
    fontSize: 14,
    fontWeight: '700',
  },
  currentPrice: {
    fontSize: 36,
    fontWeight: '900',
    color: COLORS.primaryOrange,
    marginBottom: 4,
  },
  priceChange: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
  },
  chartContainer: {
    marginTop: 8,
  },
  chartLabel: {
    fontSize: 12,
    color: COLORS.lightGray,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  chartTimeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  chartTimeLabel: {
    fontSize: 10,
    color: COLORS.lightGray,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: COLORS.cardBg,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.lightGray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  lastUpdated: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 8,
  },
  lastUpdatedText: {
    fontSize: 12,
    color: COLORS.lightGray,
  },
  dataSourceNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 12,
    borderRadius: 8,
  },
  dataSourceText: {
    flex: 1,
    fontSize: 11,
    color: COLORS.lightGray,
    lineHeight: 16,
  },
});
