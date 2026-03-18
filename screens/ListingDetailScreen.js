import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ListingDetailScreen = ({ route, navigation }) => {
  const { listing } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);

  const handleMessage = () => {
    Alert.alert('Mesaj', `${listing.sellerName} adlı satıcıya mesaj gönder`);
  };

  const handleLocation = () => {
    Alert.alert(
      'Harita',
      `Konum: ${listing.location.lat.toFixed(4)}, ${listing.location.lng.toFixed(4)}`
    );
  };

  const handleShare = () => {
    Alert.alert('Paylaş', 'Bu ilanı paylaş');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Resim ve Aksiyonlar */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: listing.image }}
          style={styles.mainImage}
        />
        <View style={styles.imageActions}>
          <TouchableOpacity
            style={styles.actionIconBtn}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite ? '#FF6B35' : '#fff'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionIconBtn}
            onPress={handleShare}
          >
            <Ionicons name="share-social-outline" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Fiyat */}
      <View style={styles.priceSection}>
        <Text style={styles.price}>{listing.price.toLocaleString('tr-TR')} ₺</Text>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{listing.category}</Text>
        </View>
      </View>

      {/* Başlık */}
      <View style={styles.section}>
        <Text style={styles.title} numberOfLines={3}>
          {listing.title}
        </Text>
      </View>

      {/* Meta Bilgiler */}
      <View style={styles.metaSection}>
        <View style={styles.metaItem}>
          <Ionicons name="location-outline" size={16} color="#FF6B35" />
          <Text style={styles.metaText}>{listing.distance} km uzakta</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={16} color="#FF6B35" />
          <Text style={styles.metaText}>
            {new Date(listing.createdAt).toLocaleDateString('tr-TR')}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Açıklama */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Açıklama</Text>
        <Text style={styles.description}>{listing.description}</Text>
      </View>

      <View style={styles.divider} />

      {/* Satıcı Bilgisi */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Satıcı Bilgisi</Text>
        <View style={styles.sellerCard}>
          <View style={styles.sellerAvatar}>
            <Text style={styles.avatarText}>
              {listing.sellerName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <View style={styles.sellerDetails}>
            <Text style={styles.sellerName}>{listing.sellerName}</Text>
            <Text style={styles.sellerRating}>⭐ 4.8 (127 değerlendirme)</Text>
            <TouchableOpacity>
              <Text style={styles.sellerLink}>Satıcının diğer ilanları →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Konum */}
      <View style={styles.section}>
        <View style={styles.sectionTitleRow}>
          <Ionicons name="map-outline" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Konum</Text>
        </View>
        <TouchableOpacity
          style={styles.locationCard}
          onPress={handleLocation}
        >
          <View style={styles.mapPreview}>
            <Ionicons name="map" size={40} color="#FF6B35" />
          </View>
          <View style={styles.locationInfo}>
            <Text style={styles.locationName}>
              {listing.location.lat.toFixed(4)}, {listing.location.lng.toFixed(4)}
            </Text>
            <Text style={styles.locationDesc}>Konumu haritada gör</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <TouchableOpacity style={styles.messageBtn} onPress={handleMessage}>
          <Ionicons name="chatbubble-outline" size={20} color="#fff" />
          <Text style={styles.messageBtnText}>Mesaj Gönder</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.locationBtn} onPress={handleLocation}>
          <Ionicons name="location-outline" size={20} color="#FF6B35" />
          <Text style={styles.locationBtnText}>Konumu Gör</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  imageContainer: {
    position: 'relative',
    width: screenWidth,
    height: 280,
  },
  mainImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#e0e0e0',
  },
  imageActions: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    flexDirection: 'row',
    gap: 8,
  },
  actionIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6B35',
  },
  categoryBadge: {
    backgroundColor: '#FFE4D6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 12,
    color: '#FF6B35',
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginVertical: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    lineHeight: 24,
  },
  metaSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 14,
    color: '#666',
  },
  divider: {
    height: 8,
    backgroundColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  sellerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 10,
    borderColor: '#f0f0f0',
    borderWidth: 1,
  },
  sellerAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  avatarText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },
  sellerDetails: {
    flex: 1,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  sellerRating: {
    fontSize: 12,
    color: '#FF6B35',
    marginTop: 2,
    fontWeight: '500',
  },
  sellerLink: {
    fontSize: 12,
    color: '#FF6B35',
    marginTop: 6,
    fontWeight: '600',
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderColor: '#f0f0f0',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    gap: 12,
  },
  mapPreview: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#FFE4D6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationInfo: {
    flex: 1,
  },
  locationName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  locationDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: '#fff',
    marginVertical: 1,
  },
  messageBtn: {
    flex: 1,
    backgroundColor: '#FF6B35',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 10,
    gap: 8,
    elevation: 2,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  messageBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  locationBtn: {
    flex: 1,
    backgroundColor: '#fff',
    borderColor: '#FF6B35',
    borderWidth: 2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 13,
    borderRadius: 10,
    gap: 8,
  },
  locationBtnText: {
    color: '#FF6B35',
    fontSize: 15,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 20,
  },
});

export default ListingDetailScreen;
