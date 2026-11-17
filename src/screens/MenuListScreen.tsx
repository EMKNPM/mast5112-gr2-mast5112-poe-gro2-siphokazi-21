// Reference note:
// The FlatList page (Meta Platforms, Inc., 2026b) showed me keyExtractor, ItemSeparatorComponent and
// ListEmptyComponent. I used Array.prototype.filter (MDN Web Docs, 2026a) for the search and course
// filter, and useMemo (Meta Platforms, Inc., 2026h) so the list is only filtered when something changes.

import { useMemo, useState } from 'react';
import { Alert, FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { AppButton } from '../components/AppButton';
import { CourseFilter } from '../components/CourseFilter';
import { EmptyState } from '../components/EmptyState';
import { FeedbackBanner } from '../components/FeedbackBanner';
import { MenuItemCard } from '../components/MenuItemCard';
import { ScreenHeader } from '../components/ScreenHeader';
import { SearchBar } from '../components/SearchBar';
import { COLORS, FONT } from '../constants';
import { useMenu } from '../hooks/useMenu';
import type { CourseFilter as CourseFilterValue, MainTabParamList, MenuItem, RootStackParamList } from '../types';

type MenuListScreenProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Menu'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function MenuListScreen({ navigation }: MenuListScreenProps) {
  const { menuItems, feedback, dismissFeedback, deleteMenuItem } = useMenu();
  const [searchText, setSearchText] = useState('');
  const [courseFilter, setCourseFilter] = useState<CourseFilterValue>('All');

  const filteredItems = useMemo(() => {
    const searchWord = searchText.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCourse = courseFilter === 'All' || item.course === courseFilter;

      const matchesSearch =
        searchWord.length === 0 ||
        item.dishName.toLowerCase().includes(searchWord) ||
        item.description.toLowerCase().includes(searchWord);

      return matchesCourse && matchesSearch;
    });
  }, [menuItems, searchText, courseFilter]);

  function clearFilters() {
    setSearchText('');
    setCourseFilter('All');
  }

  function confirmDelete(item: MenuItem) {
    const message = `${item.dishName} will be removed from the menu. This cannot be undone.`;

    // Alert does nothing when the app runs in a browser, so on web I ask with the normal confirm box.
    if (Platform.OS === 'web') {
      if (window.confirm(`Delete this dish?\n\n${message}`)) {
        deleteMenuItem(item.id);
      }
      return;
    }

    Alert.alert('Delete this dish?', message, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteMenuItem(item.id),
      },
    ]);
  }

  const dishWord = menuItems.length === 1 ? 'dish' : 'dishes';
  const hasFilters = searchText.trim().length > 0 || courseFilter !== 'All';

  return (
    <View style={styles.screen}>
      <ScreenHeader title="Chef's Menu" subtitle="Today's menu at a glance" />

      <FeedbackBanner feedback={feedback} onDismiss={dismissFeedback} />

      <View style={styles.addRow}>
        <AppButton label="Add menu item" onPress={() => navigation.navigate('Add')} />
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MenuItemCard
            item={item}
            onEdit={() => navigation.navigate('EditMenuItem', { itemId: item.id })}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <SearchBar
              value={searchText}
              onChangeText={setSearchText}
              onClear={() => setSearchText('')}
            />
            <CourseFilter selected={courseFilter} onSelect={setCourseFilter} />
            <View style={styles.countRow}>
              <Text style={styles.resultCount}>
                Showing {filteredItems.length} of {menuItems.length} {dishWord}
              </Text>
              {/* One tap puts the search word and the course back to the full menu. */}
              {hasFilters ? (
                <Pressable
                  onPress={clearFilters}
                  accessibilityRole="button"
                  accessibilityLabel="Clear the search and the course filter"
                  hitSlop={6}
                  style={styles.clearFiltersButton}
                >
                  <Text style={styles.clearFiltersText}>Clear filters</Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        }
        ListEmptyComponent={
          menuItems.length === 0 ? (
            <EmptyState
              title="Your menu is empty"
              message="Add your first dish and it will show up here straight away."
              actionLabel="Add a dish"
              onAction={() => navigation.navigate('Add')}
            />
          ) : (
            <EmptyState
              title="No dishes found"
              message="Try another search word, or show all the courses again."
              actionLabel="Clear filters"
              onAction={clearFilters}
            />
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.lightBlue,
  },
  addRow: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  listHeader: {
    gap: 12,
    marginBottom: 14,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  resultCount: {
    flex: 1,
    color: COLORS.muted,
    fontSize: FONT.small,
  },
  clearFiltersButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  clearFiltersText: {
    color: COLORS.primary,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  separator: {
    height: 12,
  },
});
