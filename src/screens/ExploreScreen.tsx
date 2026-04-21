import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors as COLORS, spacing as SPACING, radii as BORDER_RADIUS } from '../constants/theme';
import { templates } from '../constants/mockData';
import TemplateCard from '../components/TemplateCard';
import SearchBar from '../components/SearchBar';

interface ExploreScreenProps {
  navigation: any;
}

export default function ExploreScreen({ navigation }: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'trending' | 'newest' | 'popular'>('trending');

  // Featured templates are those marked with featured: true
  const featuredTemplates = templates.filter((t) => t.featured);
  
  const sortedTemplates = [...featuredTemplates].sort((a, b) => {
    if (sortBy === 'newest') {
      return b.id.localeCompare(a.id);
    } else if (sortBy === 'popular') {
      return (b.slides || 0) - (a.slides || 0);
    }
    return 0;
  });

  const filteredTemplates = sortedTemplates.filter((template) =>
    template.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFavoritePress = (templateId: string) => {
    setFavorites((prev) =>
      prev.includes(templateId)
        ? prev.filter((id) => id !== templateId)
        : [...prev, templateId]
    );
  };

  const SortOption = ({ label, value }: { label: string; value: typeof sortBy }) => (
    <TouchableOpacity
      style={[
        styles.sortButton,
        sortBy === value && styles.sortButtonActive,
      ]}
      onPress={() => setSortBy(value)}
    >
      <Text
        style={[
          styles.sortButtonText,
          sortBy === value && styles.sortButtonTextActive,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Discover trending templates</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={() => setSearchQuery('')}
          placeholder="Search featured templates..."
        />

        <View style={styles.sortContainer}>
          <SortOption label="Trending" value="trending" />
          <SortOption label="Newest" value="newest" />
          <SortOption label="Popular" value="popular" />
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <MaterialIcons name="star" size={20} color={COLORS.gold} />
            <Text style={styles.statText}>{filteredTemplates.length} Featured</Text>
          </View>
          <View style={styles.statItem}>
            <MaterialIcons name="favorite" size={20} color={COLORS.purple} />
            <Text style={styles.statText}>{favorites.length} Saved</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Featured Templates</Text>
        <View style={styles.templatesGrid}>
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              id={template.id}
              title={template.title}
              category={template.category}
              isFavorite={favorites.includes(template.id)}
              onPress={() =>
                navigation.navigate('ProjectWizard', { templateId: template.id })
              }
              onFavoritePress={() => handleFavoritePress(template.id)}
            />
          ))}
        </View>

        {filteredTemplates.length === 0 && (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="search-off" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No templates found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  scrollContent: {
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
  },
  sortContainer: {
    flexDirection: 'row',
    gap: SPACING * 0.5,
    marginVertical: SPACING,
  },
  sortButton: {
    paddingHorizontal: SPACING,
    paddingVertical: SPACING * 0.5,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sortButtonActive: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },
  sortButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  sortButtonTextActive: {
    color: COLORS.white,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: SPACING,
    marginBottom: SPACING * 2,
  },
  statItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING * 0.5,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
    borderRadius: BORDER_RADIUS,
  },
  statText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING,
  },
  templatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING,
    marginBottom: SPACING * 3,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING * 4,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginTop: SPACING,
  },
  emptySubtext: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: SPACING * 0.5,
  },
});
