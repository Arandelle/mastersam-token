import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

interface TokenomicItem {
  label: string;
  percentage: number;
  color: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const tokenomicsData: TokenomicItem[] = [
  { label: 'Liquidity Pool', percentage: 40, color: '#E74C3C', icon: 'water' },
  { label: 'Community Rewards', percentage: 25, color: '#F39C12', icon: 'gift' },
  { label: 'Development', percentage: 15, color: '#3498DB', icon: 'code-slash' },
  { label: 'Marketing', percentage: 10, color: '#9B59B6', icon: 'megaphone' },
  { label: 'Team', percentage: 10, color: '#27AE60', icon: 'people' },
];

export default function TokenomicsSection() {
  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="chart-pie" size={28} color={COLORS.primaryOrange} />
        <Text style={styles.title}>Tokenomics</Text>
      </View>

      <Text style={styles.subtitle}>
        Fair distribution for sustainable growth
      </Text>

      {/* Token Info Card */}
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Token Name</Text>
            <Text style={styles.infoValue}>MasterSam</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Symbol</Text>
            <Text style={styles.infoValue}>$MSAM</Text>
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Total Supply</Text>
            <Text style={styles.infoValue}>1,000,000,000</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Network</Text>
            <Text style={styles.infoValue}>Ethereum</Text>
          </View>
        </View>
      </View>

      {/* Distribution Chart */}
      <View style={styles.chartContainer}>
        {/* Circular Progress Visualization */}
        <View style={styles.circleChart}>
          {tokenomicsData.map((item, index) => (
            <View
              key={item.label}
              style={[
                styles.chartSegment,
                {
                  backgroundColor: item.color,
                  width: `${item.percentage}%`,
                },
              ]}
            />
          ))}
        </View>

        {/* Legend */}
        <View style={styles.legendContainer}>
          {tokenomicsData.map((item) => (
            <View key={item.label} style={styles.legendItem}>
              <View style={styles.legendLeft}>
                <View style={[styles.legendDot, { backgroundColor: item.color }]} />
                <Ionicons name={item.icon} size={16} color={item.color} />
                <Text style={styles.legendLabel}>{item.label}</Text>
              </View>
              <Text style={[styles.legendPercentage, { color: item.color }]}>
                {item.percentage}%
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Burn Mechanism */}
      <View style={styles.burnCard}>
        <View style={styles.burnHeader}>
          <MaterialCommunityIcons name="fire" size={24} color={COLORS.primaryOrange} />
          <Text style={styles.burnTitle}>Deflationary Burn</Text>
        </View>
        <Text style={styles.burnDescription}>
          1-2% of every event is automatically burned, reducing supply and increasing scarcity.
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.lightGray,
    textAlign: 'center',
    marginBottom: 24,
  },
  infoCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
    backgroundColor: COLORS.cardBg,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoItem: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.lightGray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  chartContainer: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
  },
  circleChart: {
    flexDirection: 'row',
    height: 12,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  chartSegment: {
    height: '100%',
  },
  legendContainer: {
    gap: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    fontSize: 14,
    color: COLORS.cream,
  },
  legendPercentage: {
    fontSize: 16,
    fontWeight: '700',
  },
  burnCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
  },
  burnHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  burnTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  burnDescription: {
    fontSize: 14,
    color: COLORS.cream,
    lineHeight: 22,
    marginBottom: 16,
  },
  burnStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 12,
    padding: 16,
  },
  burnStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  burnStatValue: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.primaryOrange,
    marginBottom: 4,
  },
  burnStatLabel: {
    fontSize: 11,
    color: COLORS.lightGray,
    textTransform: 'uppercase',
  },
  burnStatDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
});
