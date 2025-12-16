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

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  const openLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.gradient}>
        {/* Logo and Brand */}
        <View style={styles.brandSection}>
          <Image
            source={{ uri: IMAGES.flamingCoin }}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.brandName}>MasterSam Token</Text>
          <Text style={styles.tagline}>Chief Cooking on Blockchain</Text>
        </View>

        {/* Quick Links */}
        <View style={styles.linksSection}>
          <Text style={styles.sectionTitle}>Quick Links</Text>
          <View style={styles.linksGrid}>
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => openLink('https://dexscreener.com')}
            >
              <MaterialCommunityIcons name="chart-line" size={16} color={COLORS.lightGray} />
              <Text style={styles.linkText}>DexScreener</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => openLink('https://dextools.io')}
            >
              <MaterialCommunityIcons name="chart-areaspline" size={16} color={COLORS.lightGray} />
              <Text style={styles.linkText}>DexTools</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => openLink('https://uniswap.org')}
            >
              <MaterialCommunityIcons name="swap-horizontal" size={16} color={COLORS.lightGray} />
              <Text style={styles.linkText}>Uniswap</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.linkItem}
              onPress={() => openLink('https://worldscan.org')}
            >
              <MaterialCommunityIcons name="cube-outline" size={16} color={COLORS.lightGray} />
              <Text style={styles.linkText}>Worldscan</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Disclaimer */}
        <View style={styles.disclaimerSection}>
          <View style={styles.disclaimerHeader}>
            <Ionicons name="warning" size={18} color={COLORS.primaryOrange} />
            <Text style={styles.disclaimerTitle}>Disclaimer</Text>
          </View>
          <Text style={styles.disclaimerText}>
            MasterSam Token ($MSAM) is a meme cryptocurrency created for entertainment purposes. 
            Cryptocurrency investments are highly volatile and speculative. Always do your own 
            research (DYOR) before investing. Past performance does not guarantee future results. 
            Never invest more than you can afford to lose. This is not financial advice.
          </Text>
        </View>

        {/* Copyright */}
        <View style={styles.copyrightSection}>
          <Text style={styles.copyrightText}>
            © {currentYear} MasterSam Token. All rights reserved.
          </Text>
          <View style={styles.legalLinks}>
            <TouchableOpacity>
              <Text style={styles.legalLink}>Privacy Policy</Text>
            </TouchableOpacity>
            <Text style={styles.legalDivider}>|</Text>
            <TouchableOpacity>
              <Text style={styles.legalLink}>Terms of Service</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Built with love */}
        <View style={styles.builtWith}>
          <Text style={styles.builtWithText}>Built with</Text>
          <Ionicons name="heart" size={14} color={COLORS.primaryRed} />
          <Text style={styles.builtWithText}>by the MasterSam Team</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  gradient: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
    backgroundColor: '#0D0505',
  },
  brandSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 12,
  },
  brandName: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 13,
    color: COLORS.primaryOrange,
    fontWeight: '500',
  },
  linksSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  linksGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  linkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
  },
  linkText: {
    fontSize: 13,
    color: COLORS.lightGray,
  },
  socialSection: {
    marginBottom: 24,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(231, 76, 60, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.4)',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: 20,
  },
  disclaimerSection: {
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  disclaimerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryOrange,
  },
  disclaimerText: {
    fontSize: 11,
    color: COLORS.lightGray,
    lineHeight: 18,
    textAlign: 'center',
  },
  copyrightSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  copyrightText: {
    fontSize: 12,
    color: COLORS.lightGray,
    marginBottom: 8,
  },
  legalLinks: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legalLink: {
    fontSize: 12,
    color: COLORS.primaryOrange,
  },
  legalDivider: {
    color: COLORS.lightGray,
    fontSize: 12,
  },
  builtWith: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  builtWithText: {
    fontSize: 11,
    color: COLORS.lightGray,
  },
});
