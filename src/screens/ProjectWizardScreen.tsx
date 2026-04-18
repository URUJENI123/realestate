import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';

interface ProjectWizardScreenProps {
  navigation: any;
  route: any;
}

export default function ProjectWizardScreen({ navigation, route }: ProjectWizardScreenProps) {
  const [step, setStep] = useState(1);
  const [projectName, setProjectName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(route.params?.template || null);
  const [numSlides, setNumSlides] = useState('5');
  const [propertyType, setPropertyType] = useState('');

  const propertyTypes = [
    { id: '1', name: 'Residential', icon: '🏠' },
    { id: '2', name: 'Commercial', icon: '🏢' },
    { id: '3', name: 'Land', icon: '🌳' },
    { id: '4', name: 'Vacation', icon: '🏖️' },
  ];

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Create project and navigate to editor
      navigation.navigate('SlideEditor', {
        project: {
          name: projectName,
          template: selectedTemplate,
          numSlides: parseInt(numSlides),
          propertyType,
        },
      });
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      navigation.goBack();
    }
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return selectedTemplate !== null;
      case 2:
        return projectName.trim() !== '';
      case 3:
        return propertyType !== '' && numSlides !== '';
      default:
        return false;
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.purple, COLORS.beige]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <TouchableOpacity onPress={handleBack}>
            <MaterialIcons name="arrow-back" size={24} color={COLORS.purple} />
          </TouchableOpacity>
          <View style={styles.progressBar}>
            {[1, 2, 3].map((i) => (
              <View
                key={i}
                style={[
                  styles.progressDot,
                  i <= step && styles.progressDotActive,
                ]}
              />
            ))}
          </View>
          <Text style={styles.progressText}>
            Step {step} of 3
          </Text>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Step 1: Select Template */}
          {step === 1 && (
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <Text style={styles.stepTitle}>Choose a Template</Text>
                <Text style={styles.stepDescription}>
                  Select a template to start your carousel
                </Text>
              </View>

              <View style={styles.templatesListContainer}>
                {[
                  { id: '1', name: 'Modern Minimalist', icon: '🏢' },
                  { id: '2', name: 'Luxury Living', icon: '✨' },
                  { id: '3', name: 'Urban Lifestyle', icon: '🌆' },
                  { id: '4', name: 'Beachfront Paradise', icon: '🏖️' },
                ].map((template) => (
                  <TouchableOpacity
                    key={template.id}
                    style={[
                      styles.templateOption,
                      selectedTemplate?.id === template.id && styles.templateOptionActive,
                    ]}
                    onPress={() => setSelectedTemplate(template)}
                  >
                    <Text style={styles.templateOptionIcon}>{template.icon}</Text>
                    <Text style={styles.templateOptionText}>{template.name}</Text>
                    {selectedTemplate?.id === template.id && (
                      <MaterialIcons name="check-circle" size={24} color={COLORS.gold} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Step 2: Project Name */}
          {step === 2 && (
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <Text style={styles.stepTitle}>Project Name</Text>
                <Text style={styles.stepDescription}>
                  Give your project a name
                </Text>
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Project Name</Text>
                <View style={styles.inputWrapper}>
                  <MaterialIcons name="folder" size={20} color={COLORS.purple} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="e.g., Luxury Home Showcase"
                    placeholderTextColor={COLORS.textLight}
                    value={projectName}
                    onChangeText={setProjectName}
                  />
                </View>
              </View>

              <View style={styles.selectedTemplate}>
                <Text style={styles.selectedTemplateLabel}>Selected Template:</Text>
                <View style={styles.selectedTemplateDisplay}>
                  <Text style={styles.templateDisplayIcon}>{selectedTemplate?.image}</Text>
                  <Text style={styles.templateDisplayName}>{selectedTemplate?.title}</Text>
                </View>
              </View>
            </View>
          )}

          {/* Step 3: Project Settings */}
          {step === 3 && (
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <Text style={styles.stepTitle}>Project Settings</Text>
                <Text style={styles.stepDescription}>
                  Configure your carousel
                </Text>
              </View>

              <View style={styles.settingsSection}>
                <Text style={styles.sectionTitle}>Property Type</Text>
                <View style={styles.propertyTypesGrid}>
                  {propertyTypes.map((type) => (
                    <TouchableOpacity
                      key={type.id}
                      style={[
                        styles.propertyTypeItem,
                        propertyType === type.name && styles.propertyTypeItemActive,
                      ]}
                      onPress={() => setPropertyType(type.name)}
                    >
                      <Text style={styles.propertyTypeIcon}>{type.icon}</Text>
                      <Text style={styles.propertyTypeName}>{type.name}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.settingsSection}>
                <Text style={styles.sectionTitle}>Number of Slides</Text>
                <View style={styles.slidesInputContainer}>
                  <TouchableOpacity
                    style={styles.slideButton}
                    onPress={() => {
                      const num = Math.max(1, parseInt(numSlides) - 1);
                      setNumSlides(num.toString());
                    }}
                  >
                    <MaterialIcons name="remove" size={20} color={COLORS.white} />
                  </TouchableOpacity>
                  <View style={styles.slidesInputBox}>
                    <TextInput
                      style={styles.slidesInput}
                      value={numSlides}
                      onChangeText={setNumSlides}
                      keyboardType="number-pad"
                      textAlign="center"
                    />
                  </View>
                  <TouchableOpacity
                    style={styles.slideButton}
                    onPress={() => {
                      const num = Math.min(20, parseInt(numSlides) + 1);
                      setNumSlides(num.toString());
                    }}
                  >
                    <MaterialIcons name="add" size={20} color={COLORS.white} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Navigation Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.backButton]}
            onPress={handleBack}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.nextButton, !isStepValid() && styles.buttonDisabled]}
            onPress={handleNext}
            disabled={!isStepValid()}
          >
            <Text style={styles.nextButtonText}>
              {step === 3 ? 'Create Project' : 'Next'}
            </Text>
            <MaterialIcons name="arrow-forward" size={20} color={COLORS.purple} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: SPACING.lg,
  },
  keyboardView: {
    flex: 1,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.md,
  },
  progressBar: {
    flex: 1,
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  progressDot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ccc',
  },
  progressDotActive: {
    backgroundColor: COLORS.gold,
  },
  progressText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.purple,
    fontWeight: '600',
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  stepContainer: {
    flex: 1,
  },
  stepHeader: {
    marginBottom: SPACING.xl,
  },
  stepTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.purple,
    marginBottom: SPACING.sm,
  },
  stepDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.textLight,
  },
  templatesListContainer: {
    gap: SPACING.md,
  },
  templateOption: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    gap: SPACING.md,
  },
  templateOptionActive: {
    borderColor: COLORS.gold,
    backgroundColor: '#fef9f0',
  },
  templateOptionIcon: {
    fontSize: 32,
  },
  templateOptionText: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: '500',
  },
  inputGroup: {
    marginBottom: SPACING.lg,
  },
  label: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.purple,
    fontWeight: '600',
    marginBottom: SPACING.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    paddingHorizontal: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  inputIcon: {
    marginRight: SPACING.md,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.md,
    ...TYPOGRAPHY.body,
    color: COLORS.text,
  },
  selectedTemplate: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginTop: SPACING.xl,
  },
  selectedTemplateLabel: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textLight,
    marginBottom: SPACING.sm,
  },
  selectedTemplateDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  templateDisplayIcon: {
    fontSize: 40,
  },
  templateDisplayName: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: '600',
  },
  settingsSection: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.purple,
    marginBottom: SPACING.md,
  },
  propertyTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  propertyTypeItem: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  propertyTypeItemActive: {
    borderColor: COLORS.gold,
    backgroundColor: '#fef9f0',
  },
  propertyTypeIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  propertyTypeName: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.text,
    fontWeight: '500',
  },
  slidesInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  slideButton: {
    width: 44,
    height: 44,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slidesInputBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  slidesInput: {
    paddingVertical: SPACING.md,
    textAlign: 'center',
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  button: {
    flex: 1,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  backButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  nextButton: {
    backgroundColor: COLORS.gold,
  },
  backButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.text,
    fontWeight: '600',
  },
  nextButtonText: {
    ...TYPOGRAPHY.body,
    color: COLORS.purple,
    fontWeight: '600',
    marginRight: SPACING.sm,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
});
