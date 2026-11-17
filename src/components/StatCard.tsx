// Reference note:
// This small card is reused on the statistics screen, built from View and Text (Meta Platforms, Inc.,
// 2026a). The numbers use the dark blue from my Part 1 design so they stand out from the labels.

import { StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { COLORS, FONT } from '../constants';

interface StatCardProps {
  label: string;
  value: string;
  note?: string;
  style?: StyleProp<ViewStyle>;
}

export function StatCard({ label, value, note, style }: StatCardProps) {
  return (
    <View style={[styles.card, style]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value} numberOfLines={2}>
        {value}
      </Text>
      {note !== undefined ? <Text style={styles.note}>{note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 4,
    shadowColor: COLORS.darkBlue,
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  label: {
    color: COLORS.muted,
    fontSize: FONT.small,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  value: {
    color: COLORS.darkBlue,
    fontSize: 20,
    fontWeight: '700',
  },
  note: {
    color: COLORS.red,
    fontSize: FONT.body,
    fontWeight: '600',
  },
});
