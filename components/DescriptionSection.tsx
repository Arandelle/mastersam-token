import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

export default function DescriptionSection() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          <Ionicons name="restaurant" size={28} color={COLORS.primaryOrange} />
          <Text style={styles.headerTitle}>Welcome to MasterSam Token</Text>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.description}>
          Welcome to MasterSam Token – the sizzling meme coin that's cooking up a storm in the blockchain kitchen!
        </Text>

        {/* Feature highlights */}
        <View style={styles.featuresContainer}>
          <FeatureItem
            icon="flame"
            title="Stir Up the Flavor"
            description="Whip up daily recipes inspired by crypto trends"
          />
          <FeatureItem
            icon="trending-up"
            title="Market Sizzle"
            description="Feel the volatile gains and watch your holdings rise"
          />
          <FeatureItem
            icon="game-controller"
            title="Culinary Crypto Quest"
            description="Virtual cooking challenges and ingredient hunts"
          />
          <FeatureItem
            icon="people"
            title="Vibrant Community"
            description="Join aspiring crypto chefs on Telegram and Discord"
          />
        </View>

        {/* Call to action text */}
        <View style={styles.ctaContainer}>
          <Text style={styles.ctaText}>
            Don't just invest – plate up profits and become part of the elite squad redefining blockchain with a dash of humor and a heap of hype!
          </Text>
          <View style={styles.emojiRow}>
            <Text style={styles.emoji}>🍲</Text>
            <Text style={styles.emoji}>📈</Text>
            <Text style={styles.emoji}>🔥</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

interface FeatureItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}

function FeatureItem({ icon, title, description }: FeatureItemProps) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIconContainer}>
        <Ionicons name={icon} size={24} color={COLORS.primaryOrange} />
      </View>
      <View style={styles.featureTextContainer}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDescription}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  card: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
    backgroundColor: COLORS.cardBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
    flex: 1,
  },
  divider: {
    height: 3,
    borderRadius: 2,
    marginVertical: 16,
    backgroundColor: COLORS.primaryOrange,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: COLORS.cream,
    textAlign: 'center',
    marginBottom: 24,
  },
  featuresContainer: {
    gap: 16,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  featureIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(243, 156, 18, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: COLORS.lightGray,
    lineHeight: 20,
  },
  ctaContainer: {
    marginTop: 24,
    padding: 16,
    backgroundColor: 'rgba(231, 76, 60, 0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
  },
  ctaText: {
    fontSize: 15,
    color: COLORS.cream,
    textAlign: 'center',
    lineHeight: 24,
    fontStyle: 'italic',
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 12,
  },
  emoji: {
    fontSize: 28,
  },
});
