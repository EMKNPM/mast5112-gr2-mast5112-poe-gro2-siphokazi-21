// Reference note:
// I used the Core Components page (Meta Platforms, Inc., 2026a) for the View and Text layout of the
// card. The course tag keeps the colours from my Part 1 design so a dish can be recognised quickly.

import { StyleSheet, Text, View } from 'react-native';
import type { TextStyle, ViewStyle } from 'react-native';

import { COLORS, FONT } from '../constants';
import type { Course, MenuItem } from '../types';
import { formatCourseLabel, formatPrice } from '../utils/format';
import { AppButton } from './AppButton';

interface MenuItemCardProps {
  item: MenuItem;
  onEdit: () => void;
  onDelete: () => void;
}

interface CourseTagStyle {
  container: ViewStyle;
  text: TextStyle;
}

function getCourseTagStyle(course: Course): CourseTagStyle {
  if (course === 'Main') {
    return { container: styles.mainTag, text: styles.mainTagText };
  }

  if (course === 'Dessert') {
    return { container: styles.dessertTag, text: styles.dessertTagText };
  }

  return { container: styles.starterTag, text: styles.starterTagText };
}

export function MenuItemCard({ item, onEdit, onDelete }: MenuItemCardProps) {
  const tagStyle = getCourseTagStyle(item.course);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.dishName}>{item.dishName}</Text>
        <View style={[styles.tag, tagStyle.container]}>
          <Text style={[styles.tagText, tagStyle.text]}>{formatCourseLabel(item.course)}</Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>{formatPrice(item.price)}</Text>

        <View style={styles.actions}>
          <AppButton
            label="Edit"
            variant="outline"
            onPress={onEdit}
            accessibilityLabel={`Edit ${item.dishName}`}
            style={styles.actionButton}
          />
          <AppButton
            label="Delete"
            variant="danger"
            onPress={onDelete}
            accessibilityLabel={`Delete ${item.dishName}`}
            style={styles.actionButton}
          />
        </View>
      </View>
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
    shadowColor: COLORS.darkBlue,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  dishName: {
    flex: 1,
    color: COLORS.darkBlue,
    fontSize: FONT.medium,
    fontWeight: '700',
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: FONT.small,
    fontWeight: '600',
  },
  starterTag: {
    backgroundColor: COLORS.lightBlue,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  starterTagText: {
    color: COLORS.darkBlue,
  },
  mainTag: {
    backgroundColor: COLORS.primary,
  },
  mainTagText: {
    color: COLORS.white,
  },
  dessertTag: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  dessertTagText: {
    color: COLORS.red,
  },
  description: {
    color: COLORS.muted,
    fontSize: FONT.body,
    lineHeight: 20,
    marginTop: 8,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  price: {
    color: COLORS.red,
    fontSize: 18,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    minHeight: 44,
    paddingHorizontal: 14,
  },
});
