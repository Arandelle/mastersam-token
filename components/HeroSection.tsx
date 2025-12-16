import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { COLORS } from '../constants/colors';
import { IMAGES } from '../constants/images';

const { width } = Dimensions.get('window');

export default function HeroSection() {
  return (
    <ImageBackground
      source={{ uri: IMAGES.kitchenBanner }}
      style={styles.heroContainer}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.content}>
          {/* Chef Mascot */}
          <View style={styles.mascotContainer}>
            <Image
              source={{ uri: IMAGES.chefMascot }}
              style={styles.mascotImage}
              resizeMode="contain"
            />
            <View style={styles.glowEffect} />
          </View>

          {/* Title */}
          <Text style={styles.title}>MasterSam</Text>
          <Text style={styles.subtitle}>Chief Cooking on Blockchain</Text>

          {/* Tagline */}
          <View style={styles.taglineContainer}>
            <View style={styles.flameBadge}>
              <Text style={styles.flameEmoji}>🔥</Text>
              <Text style={styles.badgeText}>HOT MEME COIN</Text>
            </View>
          </View>

          {/* Decorative elements */}
          <View style={styles.decorativeRow}>
            <Image
              source={{ uri: IMAGES.goldenSpatula }}
              style={styles.decorativeIcon}
              resizeMode="contain"
            />
            <Image
              source={{ uri: IMAGES.flamingCoin }}
              style={styles.coinIcon}
              resizeMode="contain"
            />
            <Image
              source={{ uri: IMAGES.goldenPot }}
              style={styles.decorativeIcon}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    width: '100%',
    minHeight: 500,
  },
  overlay: {
    flex: 1,
    paddingTop: 60,
    paddingBottom: 40,
    backgroundColor: 'rgba(26, 10, 10, 0.85)',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  mascotContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  mascotImage: {
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: 20,
  },
  glowEffect: {
    position: 'absolute',
    top: -10,
    left: -10,
    right: -10,
    bottom: -10,
    borderRadius: 30,
    backgroundColor: COLORS.primaryOrange,
    opacity: 0.2,
    zIndex: -1,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.white,
    textAlign: 'center',
    textShadowColor: COLORS.primaryOrange,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.primaryOrange,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 2,
  },
  taglineContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  flameBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(231, 76, 60, 0.3)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: COLORS.primaryRed,
  },
  flameEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  badgeText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 14,
    letterSpacing: 1,
  },
  decorativeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    gap: 20,
  },
  decorativeIcon: {
    width: 50,
    height: 50,
    opacity: 0.8,
  },
  coinIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
});
