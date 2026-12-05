import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';

const sampleInvestments = [
  { id: '1', type: 'Equity', name: 'AAPL', date: '2026-01-15', amount: 'MWK 500,000' },
  { id: '2', type: 'Unit Trust', name: 'ABC Equity Fund', date: '2026-02-01', amount: 'MWK 300,000' },
  { id: '3', type: 'Equity', name: 'MSFT', date: '2026-03-10', amount: 'MWK 200,000' },
];

const sampleGoals = [
  { id: 'g1', title: 'Emergency Fund', target: 2000000, current: 800000 },
  { id: 'g2', title: 'Retirement (2026 top-up)', target: 5000000, current: 1200000 },
];

function progressPercent(current: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
}

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <ThemedText type="title" style={styles.pageTitle}>
            My Investments
          </ThemedText>
          <ThemedText type="small" style={styles.pageSubtitle}>
            Track what you own, when you bought it, and progress toward your goals.
          </ThemedText>

          <View style={styles.actionsRow}>
            <Pressable
              style={styles.actionButton}
              onPress={() => router.push('/add-equity-investment' as any)}>
              <ThemedText type="default" style={styles.actionButtonText}>
                + Add Equity
              </ThemedText>
            </Pressable>
            <Pressable
              style={styles.actionButton}
              onPress={() => router.push('/add-unit-trust-investment' as any)}>
              <ThemedText type="default" style={styles.actionButtonText}>
                + Add Unit Trust
              </ThemedText>
            </Pressable>
          </View>

          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Recent Investments
            </ThemedText>
            {sampleInvestments.map((inv) => (
              <View key={inv.id} style={styles.card}>
                <View style={styles.cardRow}>
                  <ThemedText type="default" style={styles.cardTitle}>
                    {inv.name}
                  </ThemedText>
                  <ThemedText type="small" style={styles.cardAmount}>
                    {inv.amount}
                  </ThemedText>
                </View>
                <ThemedText type="small" style={styles.cardMeta}>
                  {inv.type} • {inv.date}
                </ThemedText>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Goals & Progress
            </ThemedText>
            {sampleGoals.map((goal) => {
              const pct = progressPercent(goal.current, goal.target);
              return (
                <View key={goal.id} style={styles.card}>
                  <ThemedText type="default" style={styles.cardTitle}>
                    {goal.title}
                  </ThemedText>
                  <ThemedText type="small" style={styles.cardMeta}>
                    {pct}% • MWK {goal.current.toLocaleString()} / MWK {goal.target.toLocaleString()}
                  </ThemedText>
                  <View style={styles.progressTrack}>
                    <View style={[styles.progressFill, { width: `${pct}%` }]} />
                  </View>
                </View>
              );
            })}
          </View>

          <View style={{ height: BottomTabInset + Spacing.four }} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  pageTitle: {
    marginBottom: Spacing.half,
  },
  pageSubtitle: {
    opacity: 0.8,
    marginBottom: Spacing.two,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    flexWrap: 'wrap',
  },
  actionButton: {
    flexGrow: 1,
    minWidth: 150,
    backgroundColor: '#208AEF',
    borderRadius: 12,
    paddingVertical: Spacing.two + 2,
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  section: {
    marginTop: Spacing.two,
    gap: Spacing.two,
  },
  sectionTitle: {
    marginBottom: Spacing.half,
  },
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  cardTitle: {
    fontWeight: '600',
    flexShrink: 1,
  },
  cardAmount: {
    fontWeight: '600',
  },
  cardMeta: {
    opacity: 0.8,
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#e0e0e0',
    overflow: 'hidden',
    marginTop: Spacing.one,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#208AEF',
    borderRadius: 4,
  },
});
