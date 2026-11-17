// Reference note:
// The KeyboardAvoidingView page (Meta Platforms, Inc., 2026e) showed me how to lift the form above
// the keyboard. The Picker README (@react-native-picker/picker, 2026) covers selectedValue and
// onValueChange, which I used for the course list. Errors are shown under each field, following the
// error prevention heuristic (Nielsen, 2024).

import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Picker } from '@react-native-picker/picker';

import { COLORS, COURSES, FONT } from '../constants';
import { formatCourseLabel } from '../utils/format';
import type { Course, MenuItem, MenuItemFormErrors, MenuItemFormValues, MenuItemInput } from '../types';
import { hasFormErrors, validateMenuItem } from '../utils/validation';
import { AppButton } from './AppButton';
import { FormField } from './FormField';

interface MenuItemFormProps {
  initialItem?: MenuItem;
  submitLabel: string;
  onSubmit: (item: MenuItemInput) => void;
}

export function MenuItemForm({ initialItem, submitLabel, onSubmit }: MenuItemFormProps) {
  const [dishName, setDishName] = useState(initialItem !== undefined ? initialItem.dishName : '');
  const [description, setDescription] = useState(
    initialItem !== undefined ? initialItem.description : ''
  );
  const [course, setCourse] = useState<Course | ''>(
    initialItem !== undefined ? initialItem.course : ''
  );
  const [price, setPrice] = useState(
    initialItem !== undefined ? String(initialItem.price) : ''
  );
  const [errors, setErrors] = useState<MenuItemFormErrors>({});

  // As soon as the chef fixes a field I remove its error message so the form does not feel stuck.
  function clearError(field: keyof MenuItemFormErrors) {
    setErrors((currentErrors) => {
      if (currentErrors[field] === undefined) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
  }

  function handleCourseChange(value: string) {
    setCourse(value as Course | '');
    clearError('course');
  }

  function handleSubmit() {
    const values: MenuItemFormValues = { dishName, description, course, price };
    const nextErrors = validateMenuItem(values);

    setErrors(nextErrors);

    // The course check is repeated here so TypeScript knows a course was picked.
    if (hasFormErrors(nextErrors) || course === '') {
      return;
    }

    onSubmit({
      dishName: dishName.trim(),
      description: description.trim(),
      course,
      price: Number(price.trim()),
    });

    // The Add tab stays open in the background, so I clear the form after a save and it is ready
    // for the next dish.
    setDishName('');
    setDescription('');
    setCourse('');
    setPrice('');
    setErrors({});
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.hint}>All four fields are required. Please enter the price in Rands.</Text>

        <FormField
          label="Dish name"
          value={dishName}
          onChangeText={(text) => {
            setDishName(text);
            clearError('dishName');
          }}
          placeholder="For example, Malva Pudding"
          error={errors.dishName}
          maxLength={60}
        />

        <FormField
          label="Description"
          value={description}
          onChangeText={(text) => {
            setDescription(text);
            clearError('description');
          }}
          placeholder="What is in the dish and how is it served?"
          error={errors.description}
          multiline
          maxLength={220}
        />

        <View style={styles.field}>
          <Text style={styles.label}>Course</Text>
          <View style={[styles.pickerWrapper, errors.course !== undefined && styles.pickerError]}>
            <Picker
              selectedValue={course}
              onValueChange={handleCourseChange}
              accessibilityLabel="Course"
              style={styles.picker}
              dropdownIconColor={COLORS.darkBlue}
            >
              <Picker.Item label="Choose a course" value="" />
              {COURSES.map((courseName) => (
                <Picker.Item
                  key={courseName}
                  label={formatCourseLabel(courseName)}
                  value={courseName}
                />
              ))}
            </Picker>
          </View>
          {errors.course !== undefined ? (
            <Text style={styles.errorText} accessibilityLiveRegion="polite">
              {errors.course}
            </Text>
          ) : null}
        </View>

        <FormField
          label="Price (Rands)"
          value={price}
          onChangeText={(text) => {
            setPrice(text);
            clearError('price');
          }}
          placeholder="For example, 85.00"
          error={errors.price}
          keyboardType="decimal-pad"
          autoCapitalize="none"
          maxLength={10}
        />

        <AppButton label={submitLabel} onPress={handleSubmit} style={styles.saveButton} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
    gap: 16,
  },
  hint: {
    color: COLORS.muted,
    fontSize: FONT.body,
  },
  field: {
    gap: 6,
  },
  label: {
    color: COLORS.text,
    fontSize: FONT.body,
    fontWeight: '600',
  },
  pickerWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  pickerError: {
    borderColor: COLORS.red,
  },
  picker: {
    minHeight: 48,
    color: COLORS.text,
  },
  errorText: {
    color: COLORS.red,
    fontSize: FONT.small,
  },
  saveButton: {
    marginTop: 4,
  },
});
