// Reference note:
// The TextInput page (Meta Platforms, Inc., 2026c) explains onChangeText and placeholderTextColor.
// I added a small label and a Clear button so the chef can see what the box is for and empty it fast.

import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { COLORS, FONT } from '../constants';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onClear: () => void;
}

export function SearchBar({ value, onChangeText, onClear }: SearchBarProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Search the menu</Text>
      <View style={styles.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="Search by dish name or description"
          placeholderTextColor={COLORS.muted}
          style={styles.input}
          accessibilityLabel="Search menu items by name or description"
          returnKeyType="search"
          autoCorrect={false}
        />
        {value.length > 0 ? (
          <Pressable
            onPress={onClear}
            accessibilityRole="button"
            accessibilityLabel="Clear the search text"
            hitSlop={6}
            style={styles.clearButton}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingRight: 4,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingHorizontal: 14,
    fontSize: FONT.medium,
    color: COLORS.text,
  },
  clearButton: {
    minHeight: 44,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  clearText: {
    color: COLORS.primary,
    fontSize: FONT.body,
    fontWeight: '600',
  },
});
