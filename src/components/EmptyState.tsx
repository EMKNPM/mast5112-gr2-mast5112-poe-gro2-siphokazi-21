// Reference note:
// (Nielsen, 2024) says users should always know what is going on, so instead of a blank area the
// app explains why there is nothing to show and gives a button that fixes it.

import { StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT } from '../constants';
import { AppButton } from './AppButton';

interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, message, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>CM</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel !== undefined && onAction !== undefined ? (
        <AppButton label={actionLabel} onPress={onAction} style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 36,
    paddingHorizontal: 24,
  },
  badge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.lightBlue,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  badgeText: {
    color: COLORS.primary,
    fontSize: FONT.medium,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: COLORS.darkBlue,
    fontSize: FONT.medium,
    fontWeight: '700',
    marginBottom: 6,
    textAlign: 'center',
  },
  message: {
    color: COLORS.muted,
    fontSize: FONT.body,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 18,
  },
  action: {
    alignSelf: 'stretch',
  },
});
