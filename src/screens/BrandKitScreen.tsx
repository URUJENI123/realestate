import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors as COLORS, spacing as SPACING, typography as TYPOGRAPHY, radii as BORDER_RADIUS } from '../constants/theme';

interface BrandKitScreenProps {}

const COLOR_OPTIONS = [
  { id: '1', name: 'Purple', color: COLORS.primary },
  { id: '2', name: 'Gold', color: '#D4AF37' },
  { id: '3', name: 'Beige', color: '#F5F5DC' },
  { id: '4', name: 'Black', color: COLORS.text },
  { id: '5', name: 'White', color: COLORS.background },
  { id: '6', name: 'Gray', color: COLORS.textSecondary },
];

const BrandKitScreen = () => {
  const [brandName, setBrandName] = useState('My Brand');
  const [selectedColor, setSelectedColor] = useState('#8B5A8E');

  const [accentColor, setAccentColor] = useState('#D4AF37');
  const [logoText, setLogoText] = useState('MB');

  const renderColorOption = (option: typeof COLOR_OPTIONS[0]) => (
    <TouchableOpacity
      key={option.id}
      onPress={() => setSelectedColor(option.color)}
      style={styles.colorOption}
    >
      <View
        style={[
          styles.colorBadge,
          { backgroundColor: option.color },
          selectedColor === option.color && styles.colorBadgeActive,
        ]}
      >
        {selectedColor === option.color && (
          <MaterialIcons name="check" size={20} color={COLORS.background} />
        )}
      </View>
      <Text style={styles.colorName}>{option.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <MaterialIcons name="close" size={24} color={COLORS.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Brand Kit</Text>
        <TouchableOpacity>
          <MaterialIcons name="check" size={24} color="#D4AF37" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Brand Preview */}
        <View style={styles.previewSection}>
          <Text style={styles.sectionTitle}>Brand Preview</Text>
          <LinearGradient
            colors={[selectedColor, accentColor]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.brandPreview}
          >
            <View style={styles.logoContainer}>
              <View style={[styles.logoBadge, { backgroundColor: accentColor }]}>
                <Text style={styles.logoText}>{logoText}</Text>
              </View>
              <Text style={styles.brandPreviewName}>{brandName}</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Form Sections */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Brand Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your brand name"
            placeholderTextColor={COLORS.textSecondary}
            value={brandName}
            onChangeText={setBrandName}
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Logo Initials</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., MB"
            placeholderTextColor={COLORS.textSecondary}
            value={logoText}
            onChangeText={setLogoText}
            maxLength={3}
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Primary Color</Text>
          <View style={styles.colorGrid}>
            {COLOR_OPTIONS.map(renderColorOption)}
          </View>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Accent Color</Text>
          <View style={styles.colorGrid}>
            {COLOR_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.id}
                onPress={() => setAccentColor(option.color)}
                style={styles.colorOption}
              >
                <View
                  style={[
                    styles.colorBadge,
                    { backgroundColor: option.color },
                    accentColor === option.color && styles.colorBadgeActive,
                  ]}
                >
                  {accentColor === option.color && (
                    <MaterialIcons name="check" size={20} color={COLORS.background} />
                  )}
                </View>
                <Text style={styles.colorName}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Font & Social placeholders */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Font Style</Text>
          <View style={styles.placeholderRow}>
            <Text style={styles.placeholderText}>Modern</Text>
            <Text style={styles.placeholderText}>Classic</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Social Links</Text>
          <View style={styles.placeholderRow}>
            <Text style={styles.placeholderText}>Website</Text>
            <Text style={styles.placeholderText}>Facebook</Text>
            <Text style={styles.placeholderText}>Instagram</Text>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.primaryButton]}>
          <Text style={styles.primaryButtonText}>Save Brand Kit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '600' as const,
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    flex: 1,
  },
  previewSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: SPACING.md,
    fontWeight: '600' as const,
  },
  brandPreview: {
    height: 200,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    gap: SPACING.md,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    ...TYPOGRAPHY.h1,
    color: COLORS.background,
    fontWeight: '700' as const,
  },
  brandPreviewName: {
    ...TYPOGRAPHY.h2,
    color: COLORS.background,
    fontWeight: '700' as const,
  },
  formSection: {
    marginBottom: SPACING.lg,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...TYPOGRAPHY.bodyLarge,
    color: COLORS.text,
  },
  colorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  colorOption: {
    width: '30%',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  colorBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  colorBadgeActive: {
    borderColor: COLORS.text,
    borderWidth: 3,
  },
  colorName: {
    ...TYPOGRAPHY.labelMedium,
    color: COLORS.text,
    textAlign: 'center',
  },
  placeholderRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    flexWrap: 'wrap',
  },
  placeholderText: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...TYPOGRAPHY.bodyMedium,
    color: COLORS.text,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  button: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  primaryButtonText: {
    ...TYPOGRAPHY.labelLarge,
    color: COLORS.background,
    fontWeight: '600' as const,
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.labelLarge,
    color: COLORS.primary,
    fontWeight: '600' as const,
  },
});

export default BrandKitScreen;

