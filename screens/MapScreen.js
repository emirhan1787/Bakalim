import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { LISTINGS } from '../data/mockData';

const MapScreen = ({ navigation }) => {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedListing, setSelectedListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'list'
  const mapRef = useRef(null);
  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    getLocationAsync();
  }, []);

  useEffect(() => {
    if (selectedListing) {
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: false,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  }, [selectedListing]);

  const getLocationAsync = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Konum Bildirimi',
          'Haritayı kullanmak için konum erişimine izin verin.'
        );
        // Varsayılan konum (İstanbul)
        setUserLocation({
          latitude: 41.0082,
          longitude: 28.9784,
          accuracy: 100,
        });
        setLoading(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setUserLocation(location.coords);
    } catch (error) {
      console.error('Konum hatası:', error);
      // Varsayılan konum (İstanbul)
      setUserLocation({
        latitude: 41.0082,
        longitude: 28.9784,
        accuracy: 100,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkerPress = (listing) => {
    setSelectedListing(listing);
    mapRef.current?.animateCamera(
      {
        center: {
          latitude: listing.location.lat,
          longitude: listing.location.lng,
        },
        zoom: 15,
      },
      { duration: 500 }
    );
  };

  const handleListingPreviewPress = () => {
    if (selectedListing) {
      navigation.navigate('MapListingDetail', { listing: selectedListing });
      setSelectedListing(null);
    }
  };

  const animatedHeight = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  const animatedOpacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF6B35" />
        <Text style={styles.loadingText}>Harita yükleniyor...</Text>
      </View>
    );
  }

  if (viewMode === 'list') {
    return (
      <View style={styles.container}>
        {/* Geçiş Butonu */}
        <TouchableOpacity
          style={styles.toggleBtn}
          onPress={() => setViewMode('map')}
        >
          <Ionicons name="map" size={20} color="#fff" />
          <Text style={styles.toggleBtnText}>Harita</Text>
        </TouchableOpacity>

        {/* Liste Görünümü */}
        <View style={styles.listViewContainer}>
          {LISTINGS.map((listing) => (
            <TouchableOpacity
              key={listing.id}
              style={styles.listViewItem}
              onPress={() => {
                setViewMode('map');
                handleMarkerPress(listing);
              }}
            >
              <Image
                source={{ uri: listing.image }}
                style={styles.listViewImage}
              />
              <View style={styles.listViewContent}>
                <Text style={styles.listViewTitle} numberOfLines={2}>
                  {listing.title}
                </Text>
                <Text style={styles.listViewPrice}>
                  {listing.price.toLocaleString('tr-TR')} ₺
                </Text>
                <View style={styles.listViewMeta}>
                  <Ionicons name="location-outline" size={12} color="#FF6B35" />
                  <Text style={styles.listViewDistance}>{listing.distance} km</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#ccc" />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Harita */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={{
          latitude: userLocation?.latitude || 41.0082,
          longitude: userLocation?.longitude || 28.9784,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Kullanıcı Konumu */}
        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            }}
            title="Konumunuz"
            pinColor="#3B82F6"
          >
            <View style={styles.userLocationMarker}>
              <View style={styles.userLocationDot} />
            </View>
          </Marker>
        )}

        {/* İlan Markerları */}
        {LISTINGS.map((listing) => (
          <Marker
            key={listing.id}
            coordinate={{
              latitude: listing.location.lat,
              longitude: listing.location.lng,
            }}
            title={listing.title}
            pinColor={
              selectedListing?.id === listing.id ? '#FF6B35' : '#FF6B35'
            }
            onPress={() => handleMarkerPress(listing)}
          >
            <View
              style={[
                styles.markerContainer,
                selectedListing?.id === listing.id && styles.markerContainerActive,
              ]}
            >
              <Text style={styles.markerPrice}>
                {(listing.price / 1000).toFixed(0)}K
              </Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Geçiş Butonu (Harita/Liste) */}
      <TouchableOpacity
        style={styles.toggleBtn}
        onPress={() => setViewMode('list')}
      >
        <Ionicons name="list" size={20} color="#fff" />
        <Text style={styles.toggleBtnText}>Liste</Text>
      </TouchableOpacity>

      {/* İlan Önizleme Kartı */}
      {selectedListing && (
        <Animated.View
          style={[
            styles.previewCardContainer,
            {
              height: animatedHeight,
              opacity: animatedOpacity,
            },
          ]}
        >
          <TouchableOpacity
            style={styles.previewCard}
            onPress={handleListingPreviewPress}
            activeOpacity={0.8}
          >
            <Image
              source={{ uri: selectedListing.image }}
              style={styles.previewImage}
            />

            <View style={styles.previewContent}>
              <View style={styles.previewHeader}>
                <View style={styles.previewTextContainer}>
                  <Text style={styles.previewTitle} numberOfLines={1}>
                    {selectedListing.title}
                  </Text>
                  <Text style={styles.previewPrice}>
                    {selectedListing.price.toLocaleString('tr-TR')} ₺
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ccc" />
              </View>

              <View style={styles.previewMeta}>
                <View style={styles.previewMetaItem}>
                  <Ionicons name="location-outline" size={14} color="#FF6B35" />
                  <Text style={styles.previewMetaText}>
                    {selectedListing.distance} km
                  </Text>
                </View>
                <View style={styles.previewMetaItem}>
                  <Ionicons name="person-outline" size={14} color="#FF6B35" />
                  <Text style={styles.previewMetaText}>
                    {selectedListing.sellerName}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.closePreviewBtn}
            onPress={() => setSelectedListing(null)}
          >
            <Ionicons name="close" size={24} color="#666" />
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  map: {
    flex: 1,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  toggleBtn: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    zIndex: 10,
  },
  toggleBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  userLocationMarker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  userLocationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  markerContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  markerContainerActive: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B35',
    borderWidth: 3,
  },
  markerPrice: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 11,
  },
  previewCardContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  previewCard: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  previewImage: {
    width: 140,
    height: 200,
    backgroundColor: '#e0e0e0',
  },
  previewContent: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  previewTextContainer: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  previewPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FF6B35',
  },
  previewMeta: {
    gap: 6,
  },
  previewMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  previewMetaText: {
    fontSize: 12,
    color: '#666',
  },
  closePreviewBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#fff',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  // Liste Görünümü Stilleri
  listViewContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  listViewItem: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  listViewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
    marginRight: 12,
  },
  listViewContent: {
    flex: 1,
  },
  listViewTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  listViewPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FF6B35',
    marginBottom: 6,
  },
  listViewMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  listViewDistance: {
    fontSize: 11,
    color: '#666',
  },
});

export default MapScreen;
