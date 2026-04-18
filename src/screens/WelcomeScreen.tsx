import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

interface WelcomeScreenProps {
  navigation: any;
}

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const [currentStep, setCurrentStep] = React.useState(0);

  const slides = [
    {
      title: 'Estatesy',
      subtitle: 'Professional Real Estate Templates',
      description: 'Create stunning Instagram carousel templates for your real estate business in minutes.',
      icon: '🏠',
    },
    {
      title: 'Beautiful Designs',
      subtitle: 'Pre-made Templates',
      description: 'Choose from our curated collection of professional carousel templates designed specifically for real estate agents.',
      icon: '✨',
    },
    {
      title: 'Customize Easily',
      subtitle: 'Brand Customization',
      description: 'Add your branding, colors, and logos to create a unique look that matches your style.',
      icon: '🎨',
    },
  ];

  const handleNext = () => {
    if (currentStep < slides.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigation.navigate('SignIn');
    }
  };

  const handleSkip = () => {
    navigation.navigate('SignIn');
  };

  const slide = slides[currentStep];

  return (
    <LinearGradient
      colors={[COLORS.purple, COLORS.beige]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{slide.icon}</Text>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.subtitle}>{slide.subtitle}</Text>
          <Text style={styles.description}>{slide.description}</Text>
        </View>

        <View style={styles.dotsContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentStep && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.nextButton]}
            onPress={handleNext}
          >
            <Text style={styles.buttonText}>
              {currentStep === slides.length - 1 ? 'Get Started' : 'Next'}
            </Text>
            <MaterialIcons name="arrow-forward" size={20} color={COLORS.purple} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'space-between',
    paddingBottom: SPACING.xl,
  },
  header: {
    alignItems: 'flex-end',
    marginBottom: SPACING.xl,
  },
  skipText: {
    ...TYPOGRAPHY.body,
    color: COLORS.purple,
    fontWeight: '600',
  },
  iconContainer: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  icon: {
    fontSize: 80,
  },
  textContainer: {
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.purple,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.gold,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  description: {
    ...TYPOGRAPHY.body,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: SPACING.xs,
  },
  activeDot: {
    backgroundColor: COLORS.purple,
    width: 24,
  },
  buttonContainer: {
    marginTop: SPACING.lg,
  },
  button: {
    paddingVertical: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  nextButton: {
    backgroundColor: COLORS.beige,
  },
  buttonText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.purple,
    fontWeight: '600',
    marginRight: SPACING.sm,
  },
});
