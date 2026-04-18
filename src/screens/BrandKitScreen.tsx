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
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';

interface BrandKitScreenProps {
  navigation: any;
}

const COLOR_OPTIONS = [
  { id: '1', name: 'Purple', color: COLORS.purple },
  { id: '2', name: 'Gold', color: COLORS.gold },
  { id: '3', name: 'Beige', color: COLORS.beige },
  { id: '4', name: 'Black', color: COLORS.black },
  { id: '5', name: 'White', color: COLORS.white },
  { id: '6', name: 'Gray', color: COLORS.darkGray },
];

export default function BrandKitScreen({ navigation }: BrandKitScreenProps) {
  const [brandName, setBrandName] = useState('My Brand');
  const [selectedColor, setSelectedColor] = useState(COLORS.purple);
  const [accentColor, setAccentColor] = useState(COLORS.gold);
  const [logoText, setLogoText] = useState('MB');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="close" size={24} color={COLORS.purple} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Brand Kit</Text>
        <TouchableOpacity>
          <MaterialIcons name="check" size={24} color={COLORS.gold} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Brand Preview */}
        <View style={styles.previewSection}>
          <Text 
={styles.sectionTitle}>Brand Preview</Text>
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

        {/* Brand Name */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Brand Name</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Enter your brand name"
              placeholderTextColor={COLORS.textLight}
              value={brandName}
              onChangeText={setBrandName}
            />
          </View>
        </View>

        {/* Logo Initials */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Logo Initials</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="e.g., MB"
              placeholderTextColor={COLORS.textLight}
              value={logoText}
              onChangeText={setLogoText}
              maxLength={3}
            />
          </View>
        </View>

        {/* Primary Color */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Primary Color</Text>
          <View style={styles.colorGrid}>
            {COLOR_OPTIONS.map((option) => (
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
                    <MaterialIcons name="check" size={20} color={COLORS.white} />
                  )}
                </View>
                <Text style={styles.colorName}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Accent Color */}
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
                    <MaterialIcons name="check" size={20} color={COLORS.white} />
                  )}
                </View>
                <Text style={styles.colorName}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Font Selection */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Font Style</Text>
          <View style={styles.fontOptions}>
            {['Modern', 'Classic', 'Bold', 'Elegant'].map((font, index) => (
              <TouchableOpacity
                key={index}
                style={styles.fontOption}
              >
                <Text style={[styles.fontOptionText, { fontWeight: index === 0 ? '700' : '400' }]}>
                  {font}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Social Media Links */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Social Media Links</Text>
          <View style={styles.socialInputGroup}>
            <View style={styles.socialInputWrapper}>
              <MaterialIcons name="language" size={20} color={COLORS.purple} style={styles.socialIcon} />
              <TextInput
                style={styles.socialInput}
                placeholder="Website URL"
                placeholderTextColor={COLORS.textLight}
              />
            </View>
            <View style={styles.socialInputWrapper}>
              <Text style={styles.socialLabel}>f</Text>
              <TextInput
                style={styles.socialInput}
                placeholder="Facebook URL"
                placeholderTextColor={COLORS.textLight}
              />
            </View>
            <View style={styles.socialInputWrapper}>
              <Text style={styles.socialLabel}>@</Text>
              <TextInput
                style={styles.socialInput}
                placeholder="Instagram Handle"
                placeholderTextColor={COLORS.textLight}
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.primaryButton]}>
          <Text style={styles.primaryButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginTop: SPACING.lg,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    fontWeight: '600',
  },
  content: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  previewSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
    marginBottom: SPACING.md,
    fontWeight: '600',
  },
  brandPreview: {
    height: 200,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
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
    color: COLORS.white,
    fontWeight: '700',
  },
  brandPreviewName: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
    fontWeight: '700',
  },
  formSection: {
    marginBottom: SPACING.lg,
  },
  inputWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  input: {
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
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
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
  },
  fontOptions: {
    flexDirection: 'row',
    gap: SPACING.md,
    flexWrap: 'wrap',
  },
  fontOption: {
    flex: 1,
    minWidth: '48%',
    backgroundColor: COLORS.white,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  fontOptionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  socialInputGroup: {
    gap: SPACING.md,
  },
  socialInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  socialIcon: {
    marginRight: SPACING.md,
  },
  socialLabel: {
    ...TYPOGRAPHY.h3,
    color: COLORS.purple,
    marginRight: SPACING.md,
  },
  socialInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.white,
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
    backgroundColor: COLORS.purple,
  },
  secondaryButton: {
    backgroundColor: COLORS.beige,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  primaryButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '600',
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.purple,
    fontWeight: '600',
  },
});
