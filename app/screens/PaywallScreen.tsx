import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  X,
  HeartCrack,
  Crown,
  Infinity,
  BookOpen,
  Zap,
  BarChart2,
} from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { colors, spacing, typography, radius, shadows } from '../theme';
import { useStore } from '../lib/store';
import { useHeartCountdown } from '../hooks/useHeartCountdown';
import { track } from '../lib/analytics';
import { RootStackParamList } from '../navigation/types';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Paywall'>;
  route: RouteProp<RootStackParamList, 'Paywall'>;
};

const FEATURES: { icon: React.ReactNode; text: string }[] = [
  { icon: <Infinity size={20} color={colors.primary} strokeWidth={2} />, text: 'Unlimited hearts — never get blocked' },
  { icon: <BookOpen size={20} color={colors.primary} strokeWidth={2} />, text: 'Access all current and future content' },
  { icon: <Zap size={20} color={colors.primary} strokeWidth={2} />, text: 'No ads, no distractions' },
  { icon: <BarChart2 size={20} color={colors.primary} strokeWidth={2} />, text: 'Detailed progress analytics' },
];

export function PaywallScreen({ navigation, route }: Props) {
  const reason = route.params?.reason;
  const { hearts } = useStore();
  const countdown = useHeartCountdown(hearts.nextRegenAt);
  const isNoHearts = reason === 'no_hearts';

  // TODO: Wire up RevenueCat purchase flow here.
  // See: https://docs.revenuecat.com/docs/getting-started
  // Integration checklist (do NOT rush this — App Store subscription review
  // has specific requirements around: restore purchases, subscription management
  // link, and no "bait and switch" pricing):
  // 1. Install react-native-purchases
  // 2. Configure with RevenueCat API key from dashboard
  // 3. Fetch offerings from Purchases.getOfferings()
  // 4. Present real pricing from RevenueCat (do NOT hardcode prices)
  // 5. Handle purchase, restore, and error states
  // 6. On successful purchase: update user entitlements in Supabase
  function handleSubscribe() {
    track('paywall_shown', { reason: reason ?? 'unknown', action: 'subscribe_tapped' });
    // TODO: Purchases.purchasePackage(selectedPackage)
    console.log('[Paywall] RevenueCat purchase flow not yet wired up.');
  }

  function handleRestore() {
    // TODO: Purchases.restorePurchases()
    console.log('[Paywall] RevenueCat restore not yet wired up.');
  }

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => navigation.goBack()}
        accessibilityRole="button"
        accessibilityLabel="Close paywall"
      >
        <X size={20} color={colors.textSecondary} strokeWidth={2} />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {isNoHearts ? (
          <View style={styles.heroSection}>
            <View style={styles.heroIconWrap}>
              <HeartCrack size={40} color={colors.error} strokeWidth={1.75} />
            </View>
            <Text style={styles.mainTitle}>Out of Hearts</Text>
            <Text style={styles.subtitle}>
              Your next heart refills in:
            </Text>
            <View style={styles.countdownBadge}>
              <Text style={styles.countdown}>{countdown || '--:--'}</Text>
            </View>
            <Text style={styles.regenNote}>
              Hearts regenerate 1 every 4 hours, up to 5 max.
            </Text>
          </View>
        ) : (
          <View style={styles.heroSection}>
            <View style={styles.heroIconWrap}>
              <Crown size={40} color={colors.accentGold} strokeWidth={1.75} />
            </View>
            <Text style={styles.mainTitle}>Vantic Pro</Text>
            <Text style={styles.subtitle}>Unlimited learning, no interruptions.</Text>
          </View>
        )}

        {/* Features list */}
        <View style={styles.features}>
          {FEATURES.map((f, i) => (
            <View key={i} style={styles.featureRow}>
              <View style={styles.featureIconWrap}>{f.icon}</View>
              <Text style={styles.featureText}>{f.text}</Text>
            </View>
          ))}
        </View>

        {/* Pricing — intentionally showing placeholder until RevenueCat is wired */}
        <View style={styles.pricingNote}>
          <Text style={styles.pricingNoteText}>
            Subscription pricing coming soon.
          </Text>
        </View>

        {/* CTA — grayed out until RevenueCat is integrated */}
        <TouchableOpacity
          style={[styles.subscribeButton, styles.subscribeButtonDisabled, shadows.primary]}
          onPress={handleSubscribe}
          disabled={true}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Subscribe — coming soon"
        >
          <Text style={styles.subscribeButtonText}>Coming Soon</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.restoreButton}
          onPress={handleRestore}
          accessibilityRole="button"
          accessibilityLabel="Restore purchases"
        >
          <Text style={styles.restoreText}>Restore Purchases</Text>
        </TouchableOpacity>

        <Text style={styles.legalText}>
          Subscriptions auto-renew unless cancelled at least 24 hours before the end of the current period. Manage subscriptions in your device Settings.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  closeButton: {
    position: 'absolute',
    top: spacing.xxl,
    right: spacing.lg,
    zIndex: 10,
    padding: spacing.sm,
  },
  content: {
    padding: spacing.xl,
    paddingTop: spacing.xxl + spacing.lg,
    alignItems: 'center',
    gap: spacing.xl,
  },
  heroSection: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  heroIconWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  mainTitle: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.extrabold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.sizes.lg,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  countdownBadge: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginVertical: spacing.sm,
  },
  countdown: {
    fontSize: typography.sizes.xxxl,
    fontWeight: typography.weights.extrabold,
    color: colors.textPrimary,
    fontVariant: ['tabular-nums'],
  },
  regenNote: {
    fontSize: typography.sizes.sm,
    color: colors.textMuted,
    textAlign: 'center',
  },
  features: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIconWrap: {
    width: 28,
    alignItems: 'center',
  },
  featureText: {
    flex: 1,
    fontSize: typography.sizes.md,
    color: colors.textPrimary,
  },
  pricingNote: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: radius.md,
    padding: spacing.md,
    width: '100%',
  },
  pricingNoteText: {
    color: colors.textMuted,
    fontSize: typography.sizes.sm,
    textAlign: 'center',
  },
  subscribeButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.xl,
    width: '100%',
    alignItems: 'center',
  },
  subscribeButtonDisabled: {
    opacity: 0.4,
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  restoreButton: {
    padding: spacing.md,
  },
  restoreText: {
    color: colors.textSecondary,
    fontSize: typography.sizes.sm,
  },
  legalText: {
    fontSize: typography.sizes.xs,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: typography.sizes.xs * typography.lineHeights.relaxed,
    paddingBottom: spacing.lg,
  },
});
