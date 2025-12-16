import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

const DEXSCREENER_URL = 'https://dexscreener.com';
const DEXTOOLS_URL = 'https://www.dextools.io';

export default function AnalyticsSection() {
  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <Ionicons name="analytics" size={28} color={COLORS.primaryOrange} />
        <Text style={styles.title}>Token Analytics</Text>
      </View>

      <Text style={styles.subtitle}>
        Track MasterSam Token performance in real-time
      </Text>

      {/* Analytics Cards */}
      <View style={styles.cardsContainer}>
        {/* DexScreener Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => openLink(DEXSCREENER_URL)}
          activeOpacity={0.8}
        >
          <View style={[styles.cardGradient, { backgroundColor: '#1A1A2E' }]}>
            <View style={styles.cardIcon}>
              <MaterialCommunityIcons name="chart-line" size={32} color="#00D4AA" />
            </View>
            <Text style={styles.cardTitle}>DexScreener</Text>
            <Text style={styles.cardDescription}>
              Real-time charts & trading data
            </Text>
            <View style={styles.cardButton}>
              <Text style={styles.cardButtonText}>View Charts</Text>
              <Ionicons name="arrow-forward" size={16} color="#00D4AA" />
            </View>
          </View>
        </TouchableOpacity>

        {/* DexTools Card */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => openLink(DEXTOOLS_URL)}
          activeOpacity={0.8}
        >
          <View style={[styles.cardGradient, { backgroundColor: '#0F2840' }]}>
            <View style={styles.cardIcon}>
              <MaterialCommunityIcons name="chart-areaspline" size={32} color="#05C7F2" />
            </View>
            <Text style={styles.cardTitle}>DexTools</Text>
            <Text style={styles.cardDescription}>
              Advanced analytics & insights
            </Text>
            <View style={styles.cardButton}>
              <Text style={[styles.cardButtonText, { color: '#05C7F2' }]}>
                Explore Data
              </Text>
              <Ionicons name="arrow-forward" size={16} color="#05C7F2" />
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Stats Preview */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>$0.0001</Text>
          <Text style={styles.statLabel}>Price</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>1B</Text>
          <Text style={styles.statLabel}>Total Supply</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: '#27AE60' }]}>+24.5%</Text>
          <Text style={styles.statLabel}>24h Change</Text>
        </View>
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
  cardsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  card: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  cardGradient: {
    padding: 20,
    alignItems: 'center',
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 12,
    color: COLORS.lightGray,
    textAlign: 'center',
    marginBottom: 16,
  },
  cardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#00D4AA',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primaryOrange,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.lightGray,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 8,
  },
});
