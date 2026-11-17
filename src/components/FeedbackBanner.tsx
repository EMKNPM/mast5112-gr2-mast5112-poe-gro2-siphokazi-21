// Reference note:
// (Nielsen, 2024) says the app should always show what just happened, so this small banner tells
// the chef when a dish was saved, updated or deleted without blocking the whole screen.

import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS, FONT } from '../constants';
import type { Feedback } from '../hooks/useMenu';

interface FeedbackBannerProps {
  feedback: Feedback | null;
  onDismiss: () => void;
}

export function FeedbackBanner({ feedback, onDismiss }: FeedbackBannerProps) {
  if (feedback === null) {
    return null;
  }

  const isError = feedback.type === 'error';

  return (
    <View
      style={[styles.banner, isError ? styles.errorBanner : styles.successBanner]}
      accessibilityLiveRegion="polite"
      accessibilityRole="alert"
    >
      <Text style={[styles.message, isError ? styles.errorText : styles.successText]}>
        {feedback.text}
      </Text>
      <Pressable
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityLabel="Dismiss message"
        hitSlop={8}
        style={styles.closeButton}
      >
        <Text style={[styles.closeText, isError ? styles.errorText : styles.successText]}>Close</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 10,
    paddingLeft: 14,
    paddingRight: 6,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  successBanner: {
    backgroundColor: COLORS.lightBlue,
    borderLeftColor: COLORS.primary,
  },
  errorBanner: {
    backgroundColor: COLORS.white,
    borderLeftColor: COLORS.red,
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  message: {
    flex: 1,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  successText: {
    color: COLORS.darkBlue,
  },
  errorText: {
    color: COLORS.red,
  },
  closeButton: {
    minHeight: 44,
    minWidth: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    fontSize: FONT.body,
    fontWeight: '600',
  },
});
