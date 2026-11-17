// Reference note:
// I built the top of every screen the same way, using View and Text from the Core Components page
// (Meta Platforms, Inc., 2026a). The back option is there because the edit screen sits on its own.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, FONT, RESTAURANT_NAME } from '../constants';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
}

export function ScreenHeader({ title, subtitle, onBack }: ScreenHeaderProps) {
  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.header}>
        {onBack !== undefined ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back to the menu"
            hitSlop={8}
            style={styles.backButton}
          >
            <Text style={styles.backText}>Back</Text>
          </Pressable>
        ) : null}

        <View style={styles.textBlock}>
          <Text style={styles.restaurant}>{RESTAURANT_NAME.toUpperCase()}</Text>
          <Text style={styles.title}>{title}</Text>
          {subtitle !== undefined ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.primary,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  backButton: {
    alignSelf: 'flex-start',
    minHeight: 44,
    minWidth: 44,
    justifyContent: 'center',
    marginBottom: 4,
  },
  backText: {
    color: COLORS.white,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  textBlock: {
    gap: 2,
  },
  restaurant: {
    color: COLORS.lightBlue,
    fontSize: FONT.small,
    fontWeight: '600',
    letterSpacing: 1.2,
  },
  title: {
    color: COLORS.white,
    fontSize: FONT.heading,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.lightBlue,
    fontSize: FONT.body,
  },
});
