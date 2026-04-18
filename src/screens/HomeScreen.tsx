import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { templates, categories, myProjects } from '../constants/mockData';
import TemplateCard from '../components/TemplateCard';
import SearchBar from '../components/SearchBar';

interface HomeScreenProps {
  navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredTemplates = templates.filter((template) => {
    const categoryName = categories.find((c) => c.id === selectedCategory)?.name;
    const matchesCategory =
      selectedCategory === '1' || template.category === categoryName;
    const matchesSearch = template.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleFavoritePress = (templateId: string) => {
    setFavorites((prev) =>
      prev.includes(templateId)
        ? prev.filter((id) => id !== templateId)
        : [...prev, templateId]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back!</Text>
          <Text style={styles.subGreeting}>Browse Our Templates</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.profileCircle}>
            <MaterialIcons name="person" size={24} color={COLORS.purple} />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onClear={() => setSearchQuery('')}
        />

        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  selectedCategory === item.id && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === item.id && styles.categoryTextActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonPrimary]}
            onPress={() => navigation.navigate('ProjectWizard')}
          >
            <MaterialIcons name="add-circle" size={20} color={COLORS.white} />
            <Text style={styles.actionButtonText}>New Project</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
            <MaterialIcons name="favorite" size={20} color={COLORS.purple} />
            <Text style={[styles.actionButtonText, { color: COLORS.purple }]}>
              {favorites.length}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.templatesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Templates</Text>
            <Text style={styles.resultCount}>{filteredTemplates.length}</Text>
          </View>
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredTemplates = templates.filter((template) => {
    const matchesCategory =
      selectedCategory === '1' || template.category === categories.find((c) => c.id === selectedCategory)?.name;
    const matchesSearch = template.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleTemplatePress = (templateId: string) => {
    navigation.navigate('ProjectWizard', { templateId });
  };

  const handleFavoritePress = (templateId: string) => {
    setFavorites((prev) =>
      prev.includes(templateId)
        ? prev.filter((id) => id !== templateId)
        : [...prev, templateId]
    );
  };
  {
    id: '5',
    title: 'Commercial Spaces',
    category: 'Commercial',
    price: 'Free',
    image: '🏬',
  },
  {
    id: '6',
    title: 'Investment Portfolio',
    category: 'Premium',
    price: '$6.99',
    image: '📈',
  },
];

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Residential', 'Commercial', 'Vacation', 'Premium'];

  const filteredTemplates = TEMPLATES.filter((template) => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleTemplatePress = (template: any) => {
    navigation.navigate('ProjectWizard', { template });
  };

  const renderTemplateCard = ({ item }: any) => (
    <TouchableOpacity
      style={styles.templateCard}
      onPress={() => handleTemplatePress(item)}
    >
      <LinearGradient
        colors={[COLORS.purple, COLORS.gold]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.templateImageContainer}
      >
        <Text style={styles.templateImage}>{item.image}</Text>
      </LinearGradient>
      <View style={styles.templateInfo}>
        <Text style={styles.templateTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.templateCategory}>{item.category}</Text>
        <View style={styles.priceContainer}>
          <Text style={styles.templatePrice}>{item.price}</Text>
          <MaterialIcons name="arrow-forward" size={18} color={COLORS.purple} />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome Back! 👋</Text>
          <Text style={styles.subGreeting}>Browse Our Templates</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
          <View style={styles.profileCircle}>
            <MaterialIcons name="person" size={24} color={COLORS.purple} />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <MaterialIcons name="search" size={20} color={COLORS.textLight} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search templates..."
              placeholderTextColor={COLORS.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <MaterialIcons name="tune" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  selectedCategory === item && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selectedCategory === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Quick Action Buttons */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonPrimary]}
            onPress={() => navigation.navigate('ProjectWizard')}
          >
            <MaterialIcons name="add-circle" size={24} color={COLORS.white} />
            <Text style={styles.actionButtonText}>New Project</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
            <MaterialIcons name="favorite-border" size={24} color={COLORS.purple} />
            <Text style={[styles.actionButtonText, { color: COLORS.purple }]}>Favorites</Text>
          </TouchableOpacity>
        </View>

        {/* Templates Grid */}
        <View style={styles.templatesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === 'All' ? 'All Templates' : selectedCategory}
            </Text>
            <Text style={styles.resultCount}>{filteredTemplates.length} items</Text>
          </View>
          <View style={styles.templatesGrid}>
            {filteredTemplates.map((template) => (
              <View key={template.id} style={styles.templateColumn}>
                {renderTemplateCard({ item: template })}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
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
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },
  subGreeting: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
  },
  categoriesContainer: {
    marginBottom: SPACING * 2,
  },
  categoriesList: {
    paddingVertical: SPACING * 0.5,
  },
  categoryChip: {
    paddingHorizontal: SPACING,
    paddingVertical: SPACING * 0.5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginRight: SPACING * 0.5,
  },
  categoryChipActive: {
    backgroundColor: COLORS.purple,
    borderColor: COLORS.purple,
  },
  categoryText: {
    fontSize: 13,
    color: COLORS.text,
  },
  categoryTextActive: {
    color: COLORS.white,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    gap: SPACING,
    marginBottom: SPACING * 2,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: SPACING,
    paddingHorizontal: SPACING,
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING * 0.5,
  },
  actionButtonPrimary: {
    backgroundColor: COLORS.purple,
  },
  actionButtonSecondary: {
    backgroundColor: COLORS.beige,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionButtonText: {
    fontSize: 13,
    color: COLORS.white,
    fontWeight: '600',
  },
  templatesSection: {
    marginBottom: SPACING * 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  resultCount: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  templatesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING,
  },
});
