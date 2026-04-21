import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors as COLORS, spacing as SPACING, radii as BORDER_RADIUS } from '../constants/theme';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
}

export default function SearchBar({
  placeholder = 'Search templates...',
  value,
  onChangeText,
  onClear,
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <MaterialIcons
        name="search"
        size={20}
        color={COLORS.textSecondary}
        style={styles.searchIcon}
      />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textSecondary}
        value={value}
        onChangeText={onChangeText}
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={onClear} style={styles.clearButton}>
          <MaterialIcons name="close" size={18} color={COLORS.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    marginVertical: SPACING.md,
  },
  searchIcon: {
    marginRight: SPACING.sm * 0.5,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.sm,
    fontSize: 14,
    color: COLORS.text,
  },
  clearButton: {
    padding: SPACING.sm * 0.5,
  },
});
