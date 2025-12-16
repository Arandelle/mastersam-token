import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';

// Enable LayoutAnimation for Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface RoadmapPhase {
  id: number;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  status: 'completed' | 'in-progress' | 'upcoming';
  items: string[];
}

const roadmapData: RoadmapPhase[] = [
  {
    id: 1,
    title: 'Phase 1: Launch',
    icon: 'rocket',
    status: 'in-progress',
    items: [
      'Launch on PUF Launchpad (World App)',
      'Release website and socials (X, Telegram, Facebook)',
      'Community airdrops, early incentives, and listings on DexScreener',
      'Community building on Telegram with fair airdrop criteria',
      'Complete security audits and initial marketing teasers',
    ],
  },
  {
    id: 2,
    title: 'Phase 2: The Growth',
    icon: 'trending-up',
    status: 'upcoming',
    items: [
      'List on DEXs and expand trading pairs',
      'Form partnerships with other PUF creators or food-meme projects',
      'Implement token burns 1-2% per transaction',
      'Secure DEX listings and aim for 10k holders milestone',
    ],
  },
  {
    id: 3,
    title: 'Phase 3: App Development',
    icon: 'phone-portrait',
    status: 'upcoming',
    items: [
      'Launch the Kitchen mini app in the World App',
    ],
  },
  {
    id: 4,
    title: 'Phase 4: Expansion',
    icon: 'globe',
    status: 'upcoming',
    items: [
      'Introduce virtual cooking challenges and multiplayer games for rewards and NFTs',
      'Enable cross-chain support and additional listings',
      'Launch real-world promotions to spotlight and support community members starting their own food businesses empowering aspiring entrepreneurs to turn their culinary dreams into reality!',
    ],
  },
];

export default function RoadmapSection() {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(1);

  const togglePhase = (phaseId: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedPhase(expandedPhase === phaseId ? null : phaseId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return '#27AE60';
      case 'in-progress':
        return COLORS.primaryOrange;
      default:
        return COLORS.lightGray;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Upcoming';
    }
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <MaterialCommunityIcons name="map-marker-path" size={28} color={COLORS.primaryOrange} />
        <Text style={styles.title}>MasterSam Token Roadmap</Text>
      </View>

      <Text style={styles.subtitle}>
        Our journey to revolutionize the blockchain kitchen
      </Text>

      {/* Timeline */}
      <View style={styles.timeline}>
        {roadmapData.map((phase, index) => (
          <View key={phase.id} style={styles.phaseContainer}>
            {/* Timeline connector */}
            <View style={styles.timelineConnector}>
              <View
                style={[
                  styles.timelineDot,
                  { backgroundColor: getStatusColor(phase.status) },
                ]}
              >
                {phase.status === 'completed' && (
                  <Ionicons name="checkmark" size={14} color={COLORS.white} />
                )}
                {phase.status === 'in-progress' && (
                  <View style={styles.pulseDot} />
                )}
              </View>
              {index < roadmapData.length - 1 && (
                <View
                  style={[
                    styles.timelineLine,
                    {
                      backgroundColor:
                        phase.status === 'completed'
                          ? '#27AE60'
                          : 'rgba(255, 255, 255, 0.1)',
                    },
                  ]}
                />
              )}
            </View>

            {/* Phase Card */}
            <TouchableOpacity
              style={styles.phaseCard}
              onPress={() => togglePhase(phase.id)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.phaseGradient,
                  expandedPhase === phase.id && styles.phaseGradientExpanded,
                ]}
              >
                {/* Phase Header */}
                <View style={styles.phaseHeader}>
                  <View style={styles.phaseIconContainer}>
                    <Ionicons
                      name={phase.icon}
                      size={22}
                      color={getStatusColor(phase.status)}
                    />
                  </View>
                  <View style={styles.phaseTitleContainer}>
                    <Text style={styles.phaseTitle}>{phase.title}</Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: `${getStatusColor(phase.status)}20` },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: getStatusColor(phase.status) },
                        ]}
                      >
                        {getStatusLabel(phase.status)}
                      </Text>
                    </View>
                  </View>
                  <Ionicons
                    name={expandedPhase === phase.id ? 'chevron-up' : 'chevron-down'}
                    size={20}
                    color={COLORS.lightGray}
                  />
                </View>

                {/* Phase Items (Expandable) */}
                {expandedPhase === phase.id && (
                  <View style={styles.phaseItems}>
                    {phase.items.map((item, itemIndex) => (
                      <View key={itemIndex} style={styles.phaseItem}>
                        <View
                          style={[
                            styles.itemBullet,
                            { backgroundColor: getStatusColor(phase.status) },
                          ]}
                        />
                        <Text style={styles.itemText}>{item}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </TouchableOpacity>
          </View>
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
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.lightGray,
    textAlign: 'center',
    marginBottom: 24,
  },
  timeline: {
    gap: 0,
  },
  phaseContainer: {
    flexDirection: 'row',
  },
  timelineConnector: {
    width: 30,
    alignItems: 'center',
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.white,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    marginTop: -2,
    marginBottom: -2,
  },
  phaseCard: {
    flex: 1,
    marginLeft: 12,
    marginBottom: 16,
  },
  phaseGradient: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.2)',
    backgroundColor: COLORS.cardBg,
  },
  phaseGradientExpanded: {
    borderColor: 'rgba(231, 76, 60, 0.4)',
  },
  phaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  phaseIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseTitleContainer: {
    flex: 1,
    gap: 4,
  },
  phaseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  phaseItems: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    gap: 12,
  },
  phaseItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  itemBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
  },
  itemText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.cream,
    lineHeight: 20,
  },
});
