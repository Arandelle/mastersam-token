import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { IMAGES } from '../constants/images';

interface ExchangeOption {
  id: string;
  name: string;
  type: 'DEX' | 'CEX';
  url: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
}

const exchanges: ExchangeOption[] = [
  {
    id: 'uniswap',
    name: 'Uniswap',
    type: 'DEX',
    url: 'https://app.uniswap.org',
    icon: 'swap-horizontal-circle',
    color: '#FF007A',
  },
  {
    id: 'dexscreen',
    name: 'Dexswap',
    type: 'DEX',
    url: 'https://dexscreener.com',
    icon: 'bird',
    color: '#FA52A0',
  },
  {
    id: 'biconomy',
    name: 'Biconomy',
    type: 'CEX',
    url: 'https://www.biconomy.com',
    icon: 'bitcoin',
    color: '#00D4AA',
  },
];

export default function BuySection() {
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
        <MaterialCommunityIcons name="cart" size={28} color={COLORS.primaryOrange} />
        <Text style={styles.title}>How to Buy</Text>
      </View>

      <Text style={styles.subtitle}>
        Get your $MSAM tokens in just a few steps
      </Text>

      {/* Steps */}
      <View style={styles.stepsContainer}>
        <StepCard
          number={1}
          title="Create a Wallet"
          description="Download MetaMask or any Web3 wallet and create your account"
          icon="wallet"
        />
        <StepCard
          number={2}
          title="Get WLD"
          description="Purchase World Coin from any exchange and transfer to your wallet"
          icon="diamond"
        />
        <StepCard
          number={3}
          title="Connect & Swap"
          description="Connect to a DEX, paste the contract address, and swap WLD for $MSAM"
          icon="swap-horizontal"
        />
      </View>

      {/* Exchange Options */}
      <Text style={styles.exchangeTitle}>Available On</Text>
      <View style={styles.exchangeGrid}>
        {exchanges.map((exchange) => (
          <TouchableOpacity
            key={exchange.id}
            style={styles.exchangeCard}
            onPress={() => openLink(exchange.url)}
            activeOpacity={0.8}
          >
            <View style={styles.exchangeGradient}>
              <View style={[styles.exchangeIcon, { backgroundColor: `${exchange.color}20` }]}>
                <MaterialCommunityIcons
                  name={exchange.icon}
                  size={24}
                  color={exchange.color}
                />
              </View>
              <Text style={styles.exchangeName}>{exchange.name}</Text>
              <View style={[styles.typeBadge, { backgroundColor: `${exchange.color}20` }]}>
                <Text style={[styles.typeText, { color: exchange.color }]}>
                  {exchange.type}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* CTA Button */}
      <TouchableOpacity
        style={styles.ctaButton}
        onPress={() => openLink('https://app.uniswap.org')}
        activeOpacity={0.8}
      >
        <View style={styles.ctaGradient}>
          <Image
            source={{ uri: IMAGES.flamingCoin }}
            style={styles.ctaCoin}
            resizeMode="contain"
          />
          <Text style={styles.ctaText}>Buy $MSAM Now</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
        </View>
      </TouchableOpacity>
    </View>
  );
}

interface StepCardProps {
  number: number;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

function StepCard({ number, title, description, icon }: StepCardProps) {
  return (
    <View style={styles.stepCard}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{number}</Text>
      </View>
      <View style={styles.stepContent}>
        <View style={styles.stepHeader}>
          <Ionicons name={icon} size={20} color={COLORS.primaryOrange} />
          <Text style={styles.stepTitle}>{title}</Text>
        </View>
        <Text style={styles.stepDescription}>{description}</Text>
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
  stepsContainer: {
    gap: 16,
    marginBottom: 30,
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
  },
  stepNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primaryRed,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.white,
  },
  stepContent: {
    flex: 1,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  stepDescription: {
    fontSize: 13,
    color: COLORS.lightGray,
    lineHeight: 20,
  },
  exchangeTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  exchangeGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  exchangeCard: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  exchangeGradient: {
    padding: 16,
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
  },
  exchangeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  exchangeName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 6,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  ctaButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    gap: 12,
    backgroundColor: COLORS.primaryRed,
    borderRadius: 16,
  },
  ctaCoin: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  ctaText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.white,
  },
});
