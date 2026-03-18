import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { LISTINGS } from '../data/mockData';

const CATEGORIES = [
  { id: '1', name: 'Elektronik', icon: 'phone-portrait' },
  { id: '2', name: 'Ev Eşyası', icon: 'home' },
  { id: '3', name: 'Giyim', icon: 'shirt' },
  { id: '4', name: 'Yiyecek', icon: 'fast-food' },
  { id: '5', name: 'Araç', icon: 'car' },
  { id: '6', name: 'Diğer', icon: 'ellipsis-horizontal' },
];

const HomeScreen = ({ navigation }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Konum izni alma ve konumu alma
  useEffect(() => {
    getLocationAsync();
  }, []);

  const getLocationAsync = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Konum Bildirimi',
          'Yakınındaki ilanları görmek için konum erişimine izin verin.'
        );
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setUserLocation(location.coords);
    } catch (error) {
      console.error('Konum hatası:', error);
      Alert.alert('Hata', 'Konum alınamadı. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await getLocationAsync();
    setRefreshing(false);
  };

  // Seçili kategoriye göre ilanları filtrele
  const filteredListings = selectedCategory
    ? LISTINGS.filter((listing) => listing.category === selectedCategory)
    : LISTINGS;

  const renderCategoryItem = (item) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.name && styles.categoryItemActive,
      ]}
      onPress={() => setSelectedCategory(selectedCategory === item.name ? null : item.name)}
    >
      <View
        style={[
          styles.categoryIconContainer,
          selectedCategory === item.name && styles.categoryIconContainerActive,
        ]}
      >
        <Ionicons
          name={item.icon}
          size={20}
          color={selectedCategory === item.name ? '#fff' : '#FF6B35'}
        />
      </View>
      <Text
        style={[
          styles.categoryName,
          selectedCategory === item.name && styles.categoryNameActive,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderListingItem = ({ item }) => (
    <TouchableOpacity
      style={styles.listingCard}
      onPress={() => navigation.navigate('ListingDetail', { listing: item })}
      activeOpacity={0.7}
    >
      <View style={styles.cardImageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
          defaultSource={require('../assets/icon.png')}
        />
        <View style={styles.priceTag}>
          <Text style={styles.priceTagText}>
            {item.price.toLocaleString('tr-TR')} ₺
          </Text>
        </View>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={styles.cardMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={14} color="#FF6B35" />
            <Text style={styles.metaText}>{item.distance} km</Text>
          </View>
        </View>

        <View style={styles.cardFooter}>
          <View style={styles.sellerInfo}>
            <View style={styles.sellerAvatar}>
              <Text style={styles.avatarText}>
                {item.sellerName.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.sellerName} numberOfLines={1}>
              {item.sellerName}
            </Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={18} color="#ccc" />
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Konumunuz alınıyor...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitle}>
          <Text style={styles.headerTitleText}>Yakınımdaki İlanlar</Text>
          {userLocation && (
            <View style={styles.locationBadge}>
              <Ionicons name="location" size={12} color="#fff" />
              <Text style={styles.locationBadgeText}>
                {userLocation.latitude.toFixed(2)}, {userLocation.longitude.toFixed(2)}
              </Text>
            </View>
          )}
        </View>
        <TouchableOpacity
          style={styles.refreshBtn}
          onPress={onRefresh}
        >
          <Ionicons name="refresh" size={20} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredListings}
        renderItem={renderListingItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            {/* Kategoriler */}
            <View style={styles.categoriesSection}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesScroll}
              >
                {CATEGORIES.map((category) => (
                  <View key={category.id}>
                    {renderCategoryItem(category)}
                  </View>
                ))}
              </ScrollView>
            </View>

            {/* Filtre Sonuç Bilgisi */}
            {selectedCategory && (
              <View style={styles.filterInfo}>
                <Text style={styles.filterInfoText}>
                  {filteredListings.length} ilan • {selectedCategory}
                </Text>
                <TouchableOpacity
                  onPress={() => setSelectedCategory(null)}
                >
                  <Ionicons name="close-circle" size={20} color="#FF6B35" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#FF6B35" />
        }
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  headerTitle: {
    flex: 1,
  },
  headerTitleText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  locationBadge: {
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    gap: 4,
  },
  locationBadgeText: {
    fontSize: 10,
    color: '#fff',
    fontWeight: '500',
  },
  refreshBtn: {
    padding: 8,
  },
  categoriesSection: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  categoriesScroll: {
    paddingHorizontal: 12,
    gap: 8,
  },
  categoryItem: {
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  categoryItemActive: {},
  categoryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFF0E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  categoryIconContainerActive: {
    backgroundColor: '#FF6B35',
  },
  categoryName: {
    fontSize: 11,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
    maxWidth: 60,
  },
  categoryNameActive: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  filterInfo: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  filterInfoText: {
    fontSize: 13,
    color: '#666',
    fontWeight: '500',
  },
  listContent: {
    padding: 12,
  },
  listingCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardImageContainer: {
    position: 'relative',
    width: '100%',
    height: 180,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#e0e0e0',
  },
  priceTag: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#FF6B35',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  priceTagText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 13,
  },
  cardContent: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    lineHeight: 20,
  },
  cardMeta: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#666',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopColor: '#f0f0f0',
    borderTopWidth: 1,
  },
  sellerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  sellerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  sellerName: {
    fontSize: 12,
    color: '#666',
    flex: 1,
  },
});

export default HomeScreen;
