import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS } from '../constants';

// Dummy news data
const newsCategories = [
  { id: 'all', title: 'All', active: true },
  { id: 'national', title: 'National', active: false },
  { id: 'state', title: 'State', active: false },
  { id: 'local', title: 'Local', active: false },
  { id: 'elections', title: 'Elections', active: false },
];

const newsData = [
  {
    id: 1,
    title: 'President Tinubu Announces New Economic Reforms',
    summary: 'Comprehensive package aimed at boosting Nigeria\'s economic growth and job creation across all sectors.',
    content: 'Full article content would go here...',
    author: 'APC Media Team',
    publishDate: '2024-01-15T10:30:00Z',
    category: 'National Politics',
    imageUrl: null,
    isUrgent: true,
    likes: 1250,
    comments: 89,
    scope: 'national',
  },
  {
    id: 2,
    title: 'Lagos State APC Launches Youth Empowerment Program',
    summary: 'Initiative targets 50,000 young Nigerians with skills training and entrepreneurship support.',
    content: 'Full article content would go here...',
    author: 'Lagos APC',
    publishDate: '2024-01-15T08:15:00Z',
    category: 'State Updates',
    imageUrl: null,
    isUrgent: false,
    likes: 890,
    comments: 56,
    scope: 'state',
  },
  {
    id: 3,
    title: 'Ward Elections Successfully Concluded in Kano',
    summary: 'High voter turnout recorded as APC strengthens grassroots democracy.',
    content: 'Full article content would go here...',
    author: 'Kano APC',
    publishDate: '2024-01-14T16:45:00Z',
    category: 'Elections',
    imageUrl: null,
    isUrgent: false,
    likes: 567,
    comments: 34,
    scope: 'local',
  },
  {
    id: 4,
    title: 'Infrastructure Development Progress Report',
    summary: 'Major highways, rail projects, and port developments showing significant advancement.',
    content: 'Full article content would go here...',
    author: 'Ministry of Works',
    publishDate: '2024-01-14T14:20:00Z',
    category: 'Policy Updates',
    imageUrl: null,
    isUrgent: false,
    likes: 723,
    comments: 45,
    scope: 'national',
  },
];

export default function NewsScreen() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffHours = Math.ceil(diffTime / (1000 * 60 * 60));
    
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays}d ago`;
    }
  };

  const filteredNews = newsData.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.scope === activeCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <LinearGradient
      colors={[COLORS.gradients.background[0], COLORS.gradients.background[1]]}
      style={styles.container}
    >
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search news..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={COLORS.textSecondary}
        />
      </View>

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryContainer}
        contentContainerStyle={styles.categoryContent}
      >
        {newsCategories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              activeCategory === category.id && styles.activeCategoryButton
            ]}
            onPress={() => setActiveCategory(category.id)}
          >
            <Text style={[
              styles.categoryText,
              activeCategory === category.id && styles.activeCategoryText
            ]}>
              {category.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* News List */}
      <ScrollView style={styles.newsList} showsVerticalScrollIndicator={false}>
        {filteredNews.map((item) => (
          <TouchableOpacity key={item.id} style={styles.newsCard}>
            {item.isUrgent && (
              <View style={styles.urgentBadge}>
                <Ionicons name="flash" size={12} color={COLORS.background} />
                <Text style={styles.urgentText}>BREAKING</Text>
              </View>
            )}
            
            <View style={styles.newsContent}>
              <Text style={styles.newsTitle}>{item.title}</Text>
              <Text style={styles.newsSummary}>{item.summary}</Text>
              
              <View style={styles.newsMetadata}>
                <View style={styles.authorInfo}>
                  <Text style={styles.authorName}>{item.author}</Text>
                  <Text style={styles.publishDate}>{formatDate(item.publishDate)}</Text>
                </View>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryLabel}>{item.category}</Text>
                </View>
              </View>

              <View style={styles.newsActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="heart-outline" size={18} color={COLORS.textSecondary} />
                  <Text style={styles.actionText}>{item.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="chatbubble-outline" size={18} color={COLORS.textSecondary} />
                  <Text style={styles.actionText}>{item.comments}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="share-outline" size={18} color={COLORS.textSecondary} />
                  <Text style={styles.actionText}>Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {filteredNews.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="newspaper-outline" size={64} color={COLORS.textLight} />
            <Text style={styles.emptyTitle}>No news found</Text>
            <Text style={styles.emptySubtitle}>
              {searchQuery ? 'Try a different search term' : 'Check back later for updates'}
            </Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    margin: SPACING.lg,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  categoryContainer: {
    maxHeight: 50,
  },
  categoryContent: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  categoryButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    marginRight: SPACING.sm,
  },
  activeCategoryButton: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  activeCategoryText: {
    color: COLORS.background,
  },
  newsList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  newsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  urgentBadge: {
    backgroundColor: COLORS.error,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  urgentText: {
    color: COLORS.background,
    fontSize: FONTS.sizes.xs,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  newsContent: {
    padding: SPACING.lg,
  },
  newsTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
    lineHeight: 24,
  },
  newsSummary: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  newsMetadata: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  publishDate: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    marginTop: 2,
  },
  categoryBadge: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryLabel: {
    fontSize: FONTS.sizes.xs,
    fontWeight: '600',
    color: COLORS.background,
  },
  newsActions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.lg,
  },
  actionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginLeft: 4,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xxl * 2,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SPACING.lg,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },
});