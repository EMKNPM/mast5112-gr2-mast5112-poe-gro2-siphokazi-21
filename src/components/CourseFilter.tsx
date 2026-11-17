// Reference note:
// The filter chips use Pressable (Meta Platforms, Inc., 2026d) so the selected chip shows a clear
// pressed and selected state. I put them in a horizontal ScrollView so they still fit on small phones.

import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { COLORS, COURSE_FILTERS, FONT } from '../constants';
import type { CourseFilter } from '../types';
import { formatCourseLabel } from '../utils/format';

interface CourseFilterProps {
  selected: CourseFilter;
  onSelect: (filter: CourseFilter) => void;
}

export function CourseFilter({ selected, onSelect }: CourseFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {COURSE_FILTERS.map((filter) => {
        const isSelected = filter === selected;
        const label = formatCourseLabel(filter);

        return (
          <Pressable
            key={filter}
            onPress={() => onSelect(filter)}
            accessibilityRole="button"
            accessibilityLabel={`Show ${label} dishes`}
            accessibilityState={{ selected: isSelected }}
            style={[styles.chip, isSelected && styles.selectedChip]}
          >
            <Text style={[styles.chipText, isSelected && styles.selectedChipText]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    minHeight: 44,
    paddingHorizontal: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedChip: {
    backgroundColor: COLORS.primary,
  },
  chipText: {
    color: COLORS.darkBlue,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  selectedChipText: {
    color: COLORS.white,
  },
});
