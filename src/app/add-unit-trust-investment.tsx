import { StyleSheet, View, TextInput, Pressable, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function AddUnitTrustInvestmentScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Add Unit Trust Investment' }} />
      <ThemedView style={styles.container}>
        <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <ThemedText type="title" style={styles.heading}>
              Add Unit Trust Investment
            </ThemedText>
            <ThemedText type="small" style={styles.subtitle}>
              Record a new unit trust / fund investment.
            </ThemedText>

            <View style={styles.fieldGroup}>
              <ThemedText type="default" style={styles.label}>Fund name</ThemedText>
              <TextInput
                placeholder="e.g. ABC Equity Fund"
                placeholderTextColor="#888"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <ThemedText type="default" style={styles.label}>Units</ThemedText>
              <TextInput
                placeholder="0"
                keyboardType="decimal-pad"
                placeholderTextColor="#888"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <ThemedText type="default" style={styles.label}>Buy price (per unit)</ThemedText>
              <TextInput
                placeholder="0.00"
                keyboardType="decimal-pad"
                placeholderTextColor="#888"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <ThemedText type="default" style={styles.label}>Date</ThemedText>
              <TextInput
                placeholder="YYYY-MM-DD"
                placeholderTextColor="#888"
                style={styles.input}
              />
            </View>

            <View style={styles.fieldGroup}>
              <ThemedText type="default" style={styles.label}>Notes (optional)</ThemedText>
              <TextInput
                placeholder="Any notes..."
                placeholderTextColor="#888"
                style={[styles.input, styles.textArea]}
                multiline
                numberOfLines={3}
              />
            </View>

            <Pressable style={styles.primaryButton} onPress={() => {}}>
              <ThemedText type="default" style={styles.primaryButtonText}>
                Save Unit Trust Investment
              </ThemedText>
            </Pressable>
          </ScrollView>
        </SafeAreaView>
      </ThemedView>
    </>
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
  heading: {
    marginBottom: Spacing.one,
  },
  subtitle: {
    opacity: 0.8,
    marginBottom: Spacing.two,
  },
  fieldGroup: {
    gap: Spacing.one,
  },
  label: {
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    fontSize: 16,
    color: '#111',
    backgroundColor: '#fff',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  primaryButton: {
    marginTop: Spacing.three,
    backgroundColor: '#208AEF',
    borderRadius: 10,
    paddingVertical: Spacing.two + 2,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
  },
});
