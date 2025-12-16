import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/colors';
import HeroSection from '../components/HeroSection';
import DescriptionSection from '../components/DescriptionSection';
import ContractSection from '../components/ContractSection';
import PriceTracker from '../components/PriceTracker';
import AnalyticsSection from '../components/AnalyticsSection';
import TokenomicsSection from '../components/TokenomicsSection';
import BuySection from '../components/BuySection';
import RoadmapSection from '../components/RoadmapSection';
import CommunitySection from '../components/CommunitySection';
import FooterSection from '../components/FooterSection';

export default function Index() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <HeroSection />

        {/* Description Section */}
        <DescriptionSection />

        {/* Contract Address Section */}
        <ContractSection />

        {/* Live Price Tracker Section */}
        <PriceTracker />

        {/* Analytics Section */}
        <AnalyticsSection />

        {/* Tokenomics Section */}
        <TokenomicsSection />

        {/* How to Buy Section */}
        <BuySection />

        {/* Roadmap Section */}
        <RoadmapSection />

        {/* Community Section */}
        <CommunitySection />

        {/* Footer Section */}
        <FooterSection />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkBg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});
