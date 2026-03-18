import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MY_LISTINGS = [
  { id: '1', title: 'iPhone 13', price: 25000, image: '📱' },
  { id: '2', title: 'Laptop ASUS', price: 18000, image: '💻' },
];

const ProfileScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('listings');

  const handleLogout = () => {
    Alert.alert('Çıkış', 'Çıkış yapmak istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Çıkış Yap',
        style: 'destructive',
        onPress: () => Alert.alert('Çıkış Yapıldı'),
      },
    ]);
  };

  const renderListingItem = ({ item }) => (
    <TouchableOpacity style={styles.listingTile}>
      <View style={styles.listingTileImage}>
        <Text style={styles.listingTileImageText}>{item.image}</Text>
      </View>
      <Text style={styles.listingTileTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.listingTilePrice}>
        {item.price.toLocaleString('tr-TR')} ₺
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Profil Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarLarge}>
          <Text style={styles.avatarLargeText}>K</Text>
        </View>
        <Text style={styles.profileName}>Kullanıcı Adı</Text>
        <Text style={styles.profileEmail}>kullanici@yerelticaret.com</Text>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>İlan</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Puan</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>47</Text>
            <Text style={styles.statLabel}>Takipçi</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.editProfileBtn}>
          <Ionicons name="pencil" size={16} color="#FF6B35" />
          <Text style={styles.editProfileText}>Profili Düzenle</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {/* Tab Seçimi */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'listings' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('listings')}
        >
          <Ionicons
            name={activeTab === 'listings' ? 'list' : 'list-outline'}
            size={18}
            color={activeTab === 'listings' ? '#FF6B35' : '#999'}
          />
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'listings' && styles.tabButtonTextActive,
            ]}
          >
            İlanlarım
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'sold' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('sold')}
        >
          <Ionicons
            name={activeTab === 'sold' ? 'checkmark-done' : 'checkmark-done-outline'}
            size={18}
            color={activeTab === 'sold' ? '#FF6B35' : '#999'}
          />
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'sold' && styles.tabButtonTextActive,
            ]}
          >
            Satılanlar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'favorites' && styles.tabButtonActive,
          ]}
          onPress={() => setActiveTab('favorites')}
        >
          <Ionicons
            name={activeTab === 'favorites' ? 'heart' : 'heart-outline'}
            size={18}
            color={activeTab === 'favorites' ? '#FF6B35' : '#999'}
          />
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'favorites' && styles.tabButtonTextActive,
            ]}
          >
            Favoriler
          </Text>
        </TouchableOpacity>
      </View>

      {/* İlanlar Grid */}
      {activeTab === 'listings' && (
        <View style={styles.gridContainer}>
          <FlatList
            data={MY_LISTINGS}
            renderItem={renderListingItem}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.columnWrapper}
          />
        </View>
      )}

      {activeTab === 'sold' && (
        <View style={styles.emptyTabContainer}>
          <Ionicons name="checkmark-done" size={48} color="#ddd" />
          <Text style={styles.emptyTabText}>Henüz satılan ilanınız yok</Text>
        </View>
      )}

      {activeTab === 'favorites' && (
        <View style={styles.emptyTabContainer}>
          <Ionicons name="heart" size={48} color="#ddd" />
          <Text style={styles.emptyTabText}>Henüz favori ilanınız yok</Text>
        </View>
      )}

      <View style={styles.divider} />

      {/* Ayarlar Menüsü */}
      <View style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Tercihler</Text>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="settings-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Ayarlar</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="notifications-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Bildirimler</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="lock-closed-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Gizlilik & Güvenlik</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      <View style={styles.menuSection}>
        <Text style={styles.menuSectionTitle}>Yardım & Destek</Text>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="help-circle-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Yardım Merkezi</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="document-text-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Kullanım Koşulları</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuItemLeft}>
            <Ionicons name="shield-outline" size={20} color="#FF6B35" />
            <Text style={styles.menuItemText}>Gizlilik Politikası</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>
      </View>

      {/* Çıkış Butonu */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={handleLogout}
      >
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutBtnText}>Çıkış Yap</Text>
      </TouchableOpacity>

      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  profileHeader: {
    backgroundColor: '#fff',
    paddingVertical: 24,
    alignItems: 'center',
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarLargeText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  profileEmail: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 20,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF6B35',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 6,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e0e0e0',
  },
  editProfileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#FF6B35',
    borderWidth: 1.5,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 6,
  },
  editProfileText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  divider: {
    height: 8,
    backgroundColor: '#f0f0f0',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabButtonActive: {
    borderBottomColor: '#FF6B35',
  },
  tabButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#999',
  },
  tabButtonTextActive: {
    color: '#FF6B35',
  },
  gridContainer: {
    backgroundColor: '#fff',
    padding: 12,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 12,
  },
  listingTile: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    overflow: 'hidden',
    borderColor: '#f0f0f0',
    borderWidth: 1,
  },
  listingTileImage: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#FFE4D6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listingTileImageText: {
    fontSize: 40,
  },
  listingTileTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  listingTilePrice: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF6B35',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  emptyTabContainer: {
    backgroundColor: '#fff',
    paddingVertical: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTabText: {
    fontSize: 14,
    color: '#999',
    marginTop: 12,
  },
  menuSection: {
    backgroundColor: '#fff',
    marginVertical: 8,
  },
  menuSectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#999',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingTop: 14,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  menuItemText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  logoutBtn: {
    backgroundColor: '#FF6B35',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 14,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    elevation: 2,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  logoutBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 20,
  },
});

export default ProfileScreen;
