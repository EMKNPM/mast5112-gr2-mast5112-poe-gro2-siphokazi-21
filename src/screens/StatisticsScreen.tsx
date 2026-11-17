// Reference note:
// The numbers come from my statistics helper, which uses reduce (MDN Web Docs, 2026b) to total the
// prices. I wrapped the calculation in useMemo (Meta Platforms, Inc., 2026h) so it only runs when the
// menu changes, and I format every amount with Intl.NumberFormat (MDN Web Docs, 2026c).

import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { EmptyState } from '../components/EmptyState';
import { ScreenHeader } from '../components/ScreenHeader';
import { StatCard } from '../components/StatCard';
import { COLORS, COURSES, FONT } from '../constants';
import { useMenu } from '../hooks/useMenu';
import type { MainTabParamList } from '../types';
import { formatCourseLabel, formatPrice } from '../utils/format';
import { getMenuStatistics } from '../utils/statistics';

type StatisticsScreenProps = BottomTabScreenProps<MainTabParamList, 'Statistics'>;

export function StatisticsScreen({ navigation }: StatisticsScreenProps) {
  const { menuItems } = useMenu();
  const statistics = useMemo(() => getMenuStatistics(menuItems), [menuItems]);

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Menu Statistics" subtitle="A quick look at the current menu" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {statistics.total === 0 ? (
          <EmptyState
            title="No statistics yet"
            message="Add a few dishes and the totals will appear here."
            actionLabel="Add a dish"
            onAction={() => navigation.navigate('Add')}
          />
        ) : (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Overview</Text>
              <View style={styles.row}>
                <StatCard label="Total dishes" value={String(statistics.total)} style={styles.card} />
                <StatCard
                  label="Average price"
                  value={formatPrice(statistics.averagePrice)}
                  style={styles.card}
                />
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Dishes per course</Text>
              <View style={styles.row}>
                {COURSES.map((course) => (
                  <StatCard
                    key={course}
                    label={formatCourseLabel(course)}
                    value={String(statistics.perCourse[course])}
                    style={styles.card}
                  />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Average price per course</Text>
              <View style={styles.row}>
                {COURSES.map((course) => (
                  <StatCard
                    key={course}
                    label={formatCourseLabel(course)}
                    // A course with no dishes has no average, and R 0.00 would look like a wrong price.
                    value={
                      statistics.perCourse[course] === 0
                        ? '\u2013'
                        : formatPrice(statistics.averagePerCourse[course])
                    }
                    style={styles.card}
                  />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Price range</Text>
              {statistics.mostExpensive !== null ? (
                <StatCard
                  label="Most expensive dish"
                  value={statistics.mostExpensive.dishName}
                  note={formatPrice(statistics.mostExpensive.price)}
                />
              ) : null}
              {statistics.cheapest !== null ? (
                <StatCard
                  label="Cheapest dish"
                  value={statistics.cheapest.dishName}
                  note={formatPrice(statistics.cheapest.price)}
                />
              ) : null}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.lightBlue,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
    gap: 22,
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT.medium,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  card: {
    flex: 1,
  },
});
