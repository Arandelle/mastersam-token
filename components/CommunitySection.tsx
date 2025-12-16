import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

interface SocialLink {
  id: string;
  name: string;
  icon: string;
  iconFamily: 'ionicons' | 'fontawesome';
  url: string;
  color: string;
  bgColor: string;
  followers: string;
  description: string;
}

const socialLinks: SocialLink[] = [
  {
    id: 'twitter',
    name: 'Twitter / X',
    icon: 'logo-twitter',
    iconFamily: 'ionicons',
    url: 'https://x.com/MajestixCHorn',
    color: '#1DA1F2',
    bgColor: 'rgba(29, 161, 242, 0.15)',
    description: 'Latest updates & announcements',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    icon: 'telegram',
    iconFamily: 'fontawesome',
    url: 'https://t.me/MastersSamxyz',
    color: '#0088CC',
    bgColor: 'rgba(0, 136, 204, 0.15)',
    description: 'Join our active community chat',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: 'logo-facebook',
    iconFamily: 'ionicons',
    url: 'https://www.facebook.com/share/1C8Zotthzs/',
    color: '#4267B2',
    bgColor: 'rgba(66, 103, 178, 0.15)',
    description: 'Community updates & events',
  },
];

export default function CommunitySection() {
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
        <Ionicons name="people" size={28} color={COLORS.primaryOrange} />
        <Text style={styles.title}>Join Our Community</Text>
      </View>

      <Text style={styles.subtitle}>
        Connect with fellow crypto chefs and stay updated
      </Text>

      {/* Social Cards */}
      <View style={styles.socialGrid}>
        {socialLinks.map((social) => (
          <TouchableOpacity
            key={social.id}
            style={styles.socialCard}
            onPress={() => openLink(social.url)}
            activeOpacity={0.8}
          >
            <View style={styles.socialGradient}>
              {/* Icon */}
              <View style={[styles.iconContainer, { backgroundColor: social.bgColor }]}>
                {social.iconFamily === 'ionicons' ? (
                  <Ionicons
                    name={social.icon as keyof typeof Ionicons.glyphMap}
                    size={28}
                    color={social.color}
                  />
                ) : (
                  <FontAwesome5
                    name={social.icon}
                    size={24}
                    color={social.color}
                  />
                )}
              </View>

              {/* Content */}
              <Text style={styles.socialName}>{social.name}</Text>
              <Text style={styles.socialDescription}>{social.description}</Text>
              
              {/* Join Button */}
              <View style={[styles.joinButton, { borderColor: social.color }]}>
                <Text style={[styles.joinButtonText, { color: social.color }]}>
                  Join Now
                </Text>
                <Ionicons name="arrow-forward" size={14} color={social.color} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  socialGrid: {
    gap: 12,
  },
  socialCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  socialGradient: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: COLORS.cardBg,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  socialName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
    marginBottom: 4,
  },
  socialDescription: {
    fontSize: 13,
    color: COLORS.lightGray,
    textAlign: 'center',
    marginBottom: 12,
  },
  followersBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  followersText: {
    fontSize: 14,
    fontWeight: '700',
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1.5,
  },
  joinButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  statsCard: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.3)',
    backgroundColor: 'rgba(231, 76, 60, 0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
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
  },
});
