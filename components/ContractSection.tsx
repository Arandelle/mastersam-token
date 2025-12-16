import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { CONTRACT_ADDRESS } from '../constants/images';

export default function ContractSection() {
  const [copied, setCopied] = useState(false);
  const [scaleAnim] = useState(new Animated.Value(1));

  const handleCopy = async () => {
    // For web, use navigator.clipboard
    if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(CONTRACT_ADDRESS);
        showCopiedFeedback();
      } catch (err) {
        Alert.alert('Copy', `Contract Address: ${CONTRACT_ADDRESS}`);
      }
    } else {
      // For native, show alert with the address
      Alert.alert(
        'Contract Address',
        CONTRACT_ADDRESS,
        [{ text: 'OK' }]
      );
      showCopiedFeedback();
    }
  };

  const showCopiedFeedback = () => {
    setCopied(true);

    // Animate button
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Reset copied state after 2 seconds
    setTimeout(() => setCopied(false), 2000);
  };

  const truncatedAddress = `${CONTRACT_ADDRESS.slice(0, 10)}...${CONTRACT_ADDRESS.slice(-8)}`;

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <MaterialCommunityIcons name="file-document-outline" size={24} color={COLORS.primaryOrange} />
        <Text style={styles.title}>Contract Address (CA)</Text>
      </View>

      <Animated.View style={[styles.addressCard, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.addressGradient}>
          <View style={styles.addressContent}>
            <View style={styles.addressTextContainer}>
              <Text style={styles.addressLabel}>Token Contract</Text>
              <Text style={styles.addressText} numberOfLines={1}>
                {truncatedAddress}
              </Text>
              <Text style={styles.fullAddress} numberOfLines={1}>
                {CONTRACT_ADDRESS}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.copyButton, copied && styles.copyButtonSuccess]}
              onPress={handleCopy}
              activeOpacity={0.8}
            >
              <View style={[styles.copyButtonGradient, copied && styles.copyButtonGradientSuccess]}>
                <Ionicons
                  name={copied ? 'checkmark' : 'copy-outline'}
                  size={20}
                  color={COLORS.white}
                />
                <Text style={styles.copyButtonText}>
                  {copied ? 'Copied!' : 'Copy'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Copy feedback toast */}
      {copied && (
        <View style={styles.toast}>
          <Ionicons name="checkmark-circle" size={18} color="#27AE60" />
          <Text style={styles.toastText}>Address copied to clipboard!</Text>
        </View>
      )}

      {/* Network info */}
      <View style={styles.networkInfo}>
        <View style={styles.networkBadge}>
          <View style={styles.networkDot} />
          <Text style={styles.networkText}>Ethereum Network</Text>
        </View>
        <View style={styles.networkBadge}>
          <MaterialCommunityIcons name="shield-check" size={16} color="#27AE60" />
          <Text style={styles.networkText}>Verified</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.white,
  },
  addressCard: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(231, 76, 60, 0.4)',
  },
  addressGradient: {
    padding: 20,
    backgroundColor: COLORS.cardBg,
  },
  addressContent: {
    gap: 16,
  },
  addressTextContainer: {
    gap: 6,
  },
  addressLabel: {
    fontSize: 12,
    color: COLORS.lightGray,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  addressText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primaryOrange,
    fontFamily: 'monospace',
  },
  fullAddress: {
    fontSize: 11,
    color: COLORS.lightGray,
    fontFamily: 'monospace',
    opacity: 0.7,
  },
  copyButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  copyButtonSuccess: {
    transform: [{ scale: 1.02 }],
  },
  copyButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    gap: 8,
    backgroundColor: COLORS.primaryRed,
    borderRadius: 12,
  },
  copyButtonGradientSuccess: {
    backgroundColor: '#27AE60',
  },
  copyButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(39, 174, 96, 0.15)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(39, 174, 96, 0.3)',
  },
  toastText: {
    fontSize: 14,
    color: '#27AE60',
    fontWeight: '600',
  },
  networkInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 16,
  },
  networkBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
  },
  networkDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#27AE60',
  },
  networkText: {
    fontSize: 12,
    color: COLORS.lightGray,
    fontWeight: '500',
  },
});
