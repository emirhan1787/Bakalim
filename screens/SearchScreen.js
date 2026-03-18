import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LISTINGS } from '../data/mockData';

const CATEGORIES = [
  { id: '1', name: 'Elektronik' },
  { id: '2', name: 'Ev Eşyası' },
  { id: '3', name: 'Giyim' },
  { id: '4', name: 'Yiyecek' },
  { id: '5', name: 'Araç' },
  { id: '6', name: 'Diğer' },
];

const RADIUS_OPTIONS = [
  { id: '1', label: '1km', value: 1 },
  { id: '2', label: '5km', value: 5 },
  { id: '3', label: '10km', value: 10 },
  { id: '4', label: '25km', value: 25 },
  { id: '5', label: 'Tümü', value: null },
];

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRadius, setSelectedRadius] = useState(null);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Kategori seçimini toggle et
  const toggleCategory = (categoryName) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryName)) {
        return prev.filter((c) => c !== categoryName);
      } else {
        return [...prev, categoryName];
      }
    });
  };

  // Filtrelenmiş sonuçlar
  const filteredListings = useMemo(() => {
    return LISTINGS.filter((listing) => {
      // Arama filtresi (başlık ve açıklama)
      const matchesSearch =
        searchQuery === '' ||
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Kategori filtresi
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(listing.category);

      // Yarıçap filtresi
      const matchesRadius =
        selectedRadius === null || listing.distance <= selectedRadius;

      return matchesSearch && matchesCategory && matchesRadius;
    });
  }, [searchQuery, selectedCategories, selectedRadius]);

  const renderCategoryButton = (category) => {
    const isSelected = selectedCategories.includes(category.name);
    return (
      <TouchableOpacity
        key={category.id}
        style={[
          styles.categoryButton,
          isSelected && styles.categoryButtonActive,
        ]}
        onPress={() => toggleCategory(category.name)}
      >
        <Text
          style={[
            styles.categoryButtonText,
            isSelected && styles.categoryButtonTextActive,
          ]}
        >
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderRadiusButton = (option) => {
    const isSelected = selectedRadius === option.value;
    return (
      <TouchableOpacity
        key={option.id}
        style={[
          styles.radiusButton,
          isSelected && styles.radiusButtonActive,
        ]}
        onPress={() => setSelectedRadius(option.value)}
      >
        <Text
          style={[
            styles.radiusButtonText,
            isSelected && styles.radiusButtonTextActive,
          ]}
        >
          {option.label}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderListingItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listingCard}
      onPress={() => navigation.navigate('SearchListingDetail', { listing: item })}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.cardImage}
      />

      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleContainer}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {item.title}
            </Text>
          </View>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>{item.category}</Text>
          </View>
        </View>

        <Text style={styles.cardPrice}>
          {item.price.toLocaleString('tr-TR')} ₺
        </Text>

        <View style={styles.cardMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color="#FF6B35" />
            <Text style={styles.metaText}>{item.distance} km</Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="person-outline" size={14} color="#FF6B35" />
            <Text style={styles.metaText}>{item.sellerName}</Text>
          </View>

          <View style={styles.metaItem}>
            <Ionicons name="calendar-outline" size={14} color="#FF6B35" />
            <Text style={styles.metaText}>
              {new Date(item.createdAt).toLocaleDateString('tr-TR', {
                day: '2-digit',
                month: '2-digit',
              })}
            </Text>
          </View>
        </View>
      </View>

      <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="search-outline" size={64} color="#ddd" />
      <Text style={styles.emptyTitle}>Ilan Bulunamadı</Text>
      <Text style={styles.emptySubtitle}>
        {searchQuery || selectedCategories.length > 0 || selectedRadius !== null
          ? 'Bu bölgede ilan bulunamadı. Filtrelerinizi değiştirin.'
          : 'Arama yapmak için bir şey yazın'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Arama Input */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="İlan ara..."
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery !== '' && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filtreler */}
      <ScrollView
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Yarıçap Filtresi */}
        <View style={styles.filterSection}>
          <View style={styles.filterHeader}>
            <Ionicons name="location" size={18} color="#FF6B35" />
            <Text style={styles.filterTitle}>Uzaklık</Text>
          </View>
          <View style={styles.radiusButtonsContainer}>
            {RADIUS_OPTIONS.map((option) => renderRadiusButton(option))}
          </View>
        </View>

        {/* Kategori Filtresi */}
        <View style={styles.filterSection}>
          <View style={styles.filterHeader}>
            <Ionicons name="apps" size={18} color="#FF6B35" />
            <Text style={styles.filterTitle}>Kategoriler</Text>
          </View>
          <View style={styles.categoriesGrid}>
            {CATEGORIES.map((category) => renderCategoryButton(category))}
          </View>
        </View>

        {/* Sonuç Bilgisi */}
        <View style={styles.resultInfo}>
          <Text style={styles.resultCount}>
            {filteredListings.length} ilan bulundu
          </Text>
          {(selectedCategories.length > 0 || selectedRadius !== null) && (
            <TouchableOpacity
              onPress={() => {
                setSearchQuery('');
                setSelectedCategories([]);
                setSelectedRadius(null);
              }}
            >
              <Text style={styles.clearFilters}>Filtreleri temizle</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>

      {/* İlan Listesi */}
      {filteredListings.length > 0 ? (
        <FlatList
          data={filteredListings}
          renderItem={renderListingItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          scrollEnabled={true}
        />
      ) : (
        <View style={styles.emptyStateContainer}>
          {renderEmptyState()}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    padding: 0,
  },
  filtersContainer: {
    backgroundColor: '#fff',
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
    maxHeight: 350,
  },
  filtersContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  filterSection: {
    marginBottom: 16,
  },
  filterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  radiusButtonsContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  radiusButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    backgroundColor: '#fff',
  },
  radiusButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  radiusButtonText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  radiusButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  categoriesGrid: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderColor: '#e0e0e0',
    borderWidth: 1,
    backgroundColor: '#fff',
  },
  categoryButtonActive: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  categoryButtonText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  categoryButtonTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  resultInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopColor: '#f0f0f0',
    borderTopWidth: 1,
  },
  resultCount: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  clearFilters: {
    fontSize: 13,
    color: '#FF6B35',
    fontWeight: '600',
  },
  listContent: {
    padding: 12,
  },
  listingCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cardImage: {
    width: 120,
    height: 120,
    backgroundColor: '#e0e0e0',
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    lineHeight: 18,
  },
  categoryBadge: {
    backgroundColor: '#FFE4D6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  categoryBadgeText: {
    fontSize: 10,
    color: '#FF6B35',
    fontWeight: '600',
  },
  cardPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF6B35',
    marginBottom: 8,
  },
  cardMeta: {
    gap: 8,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: '#666',
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default SearchScreen;
