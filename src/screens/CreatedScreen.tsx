import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors as COLORS, spacing as SPACING, radii as BORDER_RADIUS } from '../constants/theme';
import { myProjects } from '../constants/mockData';

interface CreatedScreenProps {
  navigation: any;
}

export default function CreatedScreen({ navigation }: CreatedScreenProps) {
  const [projects, setProjects] = useState(myProjects);
  const [selectedSort, setSelectedSort] = useState<'recent' | 'name' | 'slides'>(
    'recent'
  );

  const sortedProjects = [...projects].sort((a, b) => {
    if (selectedSort === 'recent') {
      return b.lastModified.getTime() - a.lastModified.getTime();
    } else if (selectedSort === 'name') {
      return a.name.localeCompare(b.name);
    } else {
      return b.slides - a.slides;
    }
  });

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return `${Math.floor(days / 30)} months ago`;
  };

  const handleProjectPress = (projectId: string) => {
    navigation.navigate('SlideEditor', { projectId });
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Projects</Text>
        <Text style={styles.subtitle}>Manage your carousel designs</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionButtonPrimary]}
            onPress={() => navigation.navigate('ProjectWizard')}
          >
            <MaterialIcons name="add" size={20} color={COLORS.white} />
            <Text style={styles.actionButtonText}>New Project</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton, styles.actionButtonSecondary]}>
            <MaterialIcons name="cloud-download" size={20} color={COLORS.purple} />
            <Text style={[styles.actionButtonText, { color: COLORS.purple }]}>
              Export
            </Text>
          </TouchableOpacity>
        </View>

        {/* Sort Options */}
        <View style={styles.sortContainer}>
          <TouchableOpacity
            style={[
              styles.sortButton,
              selectedSort === 'recent' && styles.sortButtonActive,
            ]}
            onPress={() => setSelectedSort('recent')}
          >
            <Text
              style={[
                styles.sortButtonText,
                selectedSort === 'recent' && styles.sortButtonTextActive,
              ]}
            >
              Recent
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sortButton,
              selectedSort === 'name' && styles.sortButtonActive,
            ]}
            onPress={() => setSelectedSort('name')}
          >
            <Text
              style={[
                styles.sortButtonText,
                selectedSort === 'name' && styles.sortButtonTextActive,
              ]}
            >
              Name
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sortButton,
              selectedSort === 'slides' && styles.sortButtonActive,
            ]}
            onPress={() => setSelectedSort('slides')}
          >
            <Text
              style={[
                styles.sortButtonText,
                selectedSort === 'slides' && styles.sortButtonTextActive,
              ]}
            >
              Slides
            </Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <MaterialIcons name="folder-open" size={24} color={COLORS.purple} />
            <Text style={styles.statValue}>{projects.length}</Text>
            <Text style={styles.statLabel}>Projects</Text>
          </View>
          <View style={styles.statCard}>
            <MaterialIcons name="image-multiple" size={24} color={COLORS.gold} />
            <Text style={styles.statValue}>
              {projects.reduce((acc, p) => acc + p.slides, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Slides</Text>
          </View>
        </View>

        {/* Projects List */}
        <Text style={styles.sectionTitle}>Projects</Text>
        {sortedProjects.length > 0 ? (
          <View style={styles.projectsList}>
            {sortedProjects.map((project) => (
              <TouchableOpacity
                key={project.id}
                style={styles.projectCard}
                onPress={() => handleProjectPress(project.id)}
              >
                <View style={styles.projectHeader}>
                  <View style={styles.projectInfo}>
                    <Text style={styles.projectName} numberOfLines={1}>
                      {project.name}
                    </Text>
                    <Text style={styles.projectMeta}>
                      {project.slides} slides • {formatDate(project.lastModified)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    style={styles.menuButton}
                    onPress={() => handleDeleteProject(project.id)}
                  >
                    <MaterialIcons name="more-vert" size={20} color={COLORS.textLight} />
                  </TouchableOpacity>
                </View>
                <View style={styles.projectPreview}>
                  <MaterialIcons
                    name="image-multiple"
                    size={40}
                    color={COLORS.lightGray}
                  />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="folder-open" size={48} color={COLORS.textLight} />
            <Text style={styles.emptyText}>No projects yet</Text>
            <Text style={styles.emptySubtext}>
              Create your first carousel template
            </Text>
            <TouchableOpacity
              style={styles.emptyButton}
              onPress={() => navigation.navigate('ProjectWizard')}
            >
              <Text style={styles.emptyButtonText}>Start Creating</Text>
            </TouchableOpacity>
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
  actionsContainer: {
    flexDirection: 'row',
    gap: SPACING,
    marginBottom: SPACING * 2,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING * 0.5,
    paddingVertical: SPACING,
    borderRadius: BORDER_RADIUS,
  },
  actionButtonPrimary: {
    backgroundColor: COLORS.purple,
  },
  actionButtonSecondary: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.white,
  },
  sortContainer: {
    flexDirection: 'row',
    gap: SPACING * 0.5,
    marginBottom: SPACING * 2,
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
  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingVertical: SPACING,
    paddingHorizontal: SPACING,
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginVertical: SPACING * 0.5,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING,
  },
  projectsList: {
    gap: SPACING,
    marginBottom: SPACING * 3,
  },
  projectCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
  },
  projectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING,
    paddingVertical: SPACING,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  projectInfo: {
    flex: 1,
  },
  projectName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  projectMeta: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  menuButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  projectPreview: {
    height: 120,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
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
    marginBottom: SPACING * 2,
  },
  emptyButton: {
    paddingHorizontal: SPACING * 2,
    paddingVertical: SPACING,
    backgroundColor: COLORS.purple,
    borderRadius: BORDER_RADIUS,
  },
  emptyButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
});
