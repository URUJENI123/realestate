import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';

interface SlideEditorScreenProps {
  navigation: any;
  route: any;
}

export default function SlideEditorScreen({ navigation, route }: SlideEditorScreenProps) {
  const project = route.params?.project;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState(
    Array.from({ length: project?.numSlides || 5 }, (_, i) => ({
      id: i,
      title: `Slide ${i + 1}`,
      description: 'Add description...',
      image: '🏠',
    }))
  );

  const handleAddSlide = () => {
    const newSlide = {
      id: slides.length,
      title: `Slide ${slides.length + 1}`,
      description: 'Add description...',
      image: '🏠',
    };
    setSlides([...slides, newSlide]);
  };

  const handleDeleteSlide = (id: number) => {
    const updatedSlides = slides.filter((slide) => slide.id !== id);
    setSlides(updatedSlides);
    if (currentSlide >= updatedSlides.length) {
      setCurrentSlide(Math.max(0, updatedSlides.length - 1));
    }
  };

  const handleUpdateSlide = (updates: any) => {
    const updatedSlides = [...slides];
    updatedSlides[currentSlide] = {
      ...updatedSlides[currentSlide],
      ...updates,
    };
    setSlides(updatedSlides);
  };

  const slide = slides[currentSlide];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.purple} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{project?.name}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('BrandKit')}>
          <MaterialIcons name="palette" size={24} color={COLORS.purple} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Slide Preview */}
        <View style={styles.previewContainer}>
          <LinearGradient
            colors={[COLORS.purple, COLORS.gold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.slidePreview}
          >
            <View style={styles.slideContent}>
              <Text style={styles.slideImage}>{slide?.image}</Text>
              <Text style={styles.slideTitle} numberOfLines={2}>{slide?.title}</Text>
              <Text style={styles.slideDescription} numberOfLines={3}>
                {slide?.description}
              </Text>
            </View>
          </LinearGradient>
          <Text style={styles.slideCounter}>
            {currentSlide + 1} of {slides.length}
          </Text>
        </View>

        {/* Slide Editor Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Slide Title</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter slide title"
                placeholderTextColor={COLORS.textLight}
                value={slide?.title}
                onChangeText={(text) => handleUpdateSlide({ title: text })}
                maxLength={50}
              />
            </View>
            <Text style={styles.charCount}>{slide?.title.length}/50</Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter slide description"
                placeholderTextColor={COLORS.textLight}
                value={slide?.description}
                onChangeText={(text) => handleUpdateSlide({ description: text })}
                multiline
                numberOfLines={4}
                maxLength={200}
              />
            </View>
            <Text style={styles.charCount}>{slide?.description.length}/200</Text>
          </View>

          {/* Slide Tools */}
          <View style={styles.toolsContainer}>
            <TouchableOpacity style={styles.toolButton}>
              <MaterialIcons name="image" size={24} color={COLORS.purple} />
              <Text style={styles.toolButtonText}>Add Image</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <MaterialIcons name="text-fields" size={24} color={COLORS.purple} />
              <Text style={styles.toolButtonText}>Text</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <MaterialIcons name="layers" size={24} color={COLORS.purple} />
              <Text style={styles.toolButtonText}>Layers</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolButton}>
              <MaterialIcons name="design-services" size={24} color={COLORS.purple} />
              <Text style={styles.toolButtonText}>Style</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Slide Navigation */}
        <View style={styles.slidesContainer}>
          <View style={styles.slidesHeader}>
            <Text style={styles.slidesTitle}>All Slides</Text>
            <TouchableOpacity
              style={styles.addSlideButton}
              onPress={handleAddSlide}
            >
              <MaterialIcons name="add" size={20} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.slidesList}
          >
            {slides.map((s, index) => (
              <TouchableOpacity
                key={s.id}
                style={[
                  styles.slideThumb,
                  index === currentSlide && styles.slideThumbActive,
                ]}
                onPress={() => setCurrentSlide(index)}
                onLongPress={() => handleDeleteSlide(s.id)}
              >
                <LinearGradient
                  colors={[COLORS.purple, COLORS.gold]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.slideThumbContent}
                >
                  <Text style={styles.slideThumbImage}>{s.image}</Text>
                </LinearGradient>
                <Text style={styles.slideThumbNumber}>{index + 1}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={[styles.actionButton, styles.secondaryButton]}>
          <MaterialIcons name="close" size={20} color={COLORS.purple} />
          <Text style={styles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
          <MaterialIcons name="save" size={20} color={COLORS.white} />
          <Text style={styles.primaryButtonText}>Save Project</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, styles.primaryButton]}>
          <MaterialIcons name="download" size={20} color={COLORS.white} />
          <Text style={styles.primaryButtonText}>Export</Text>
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
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
  },
  previewContainer: {
    marginBottom: SPACING.xl,
    alignItems: 'center',
  },
  slidePreview: {
    width: '100%',
    height: 300,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
    padding: SPACING.lg,
  },
  slideContent: {
    alignItems: 'center',
  },
  slideImage: {
    fontSize: 60,
    marginBottom: SPACING.md,
  },
  slideTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  slideDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    textAlign: 'center',
  },
  slideCounter: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  formContainer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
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
    backgroundColor: COLORS.lightGray,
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
  textAreaWrapper: {
    paddingVertical: SPACING.sm,
    minHeight: 100,
  },
  textArea: {
    textAlignVertical: 'top',
  },
  charCount: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textLight,
    marginTop: SPACING.xs,
  },
  toolsContainer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    flexWrap: 'wrap',
    marginTop: SPACING.lg,
  },
  toolButton: {
    flex: 1,
    minWidth: '48%',
    alignItems: 'center',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  toolButtonText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.purple,
  },
  slidesContainer: {
    marginBottom: SPACING.xxl,
  },
  slidesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  slidesTitle: {
    ...TYPOGRAPHY.h4,
    color: COLORS.text,
  },
  addSlideButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slidesList: {
    gap: SPACING.md,
  },
  slideThumb: {
    alignItems: 'center',
    gap: SPACING.sm,
  },
  slideThumbContent: {
    width: 80,
    height: 80,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  slideThumbActive: {
    borderColor: COLORS.gold,
  },
  slideThumbImage: {
    fontSize: 32,
  },
  slideThumbNumber: {
    ...TYPOGRAPHY.caption,
    color: COLORS.text,
    fontWeight: '600',
  },
  actionBar: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.sm,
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
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.white,
    fontWeight: '600',
  },
  secondaryButtonText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.purple,
    fontWeight: '600',
  },
});
