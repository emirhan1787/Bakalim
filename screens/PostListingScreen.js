import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CATEGORIES = [
  'Elektronik',
  'Ev Eşyası',
  'Giyim',
  'Yiyecek',
  'Araç',
  'Diğer',
];

const PostListingScreen = ({ navigation }) => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePublish = async () => {
    if (!title.trim()) {
      Alert.alert('Hata', 'Lütfen bir başlık girin');
      return;
    }
    if (!price.trim()) {
      Alert.alert('Hata', 'Lütfen fiyat girin');
      return;
    }
    if (!category) {
      Alert.alert('Hata', 'Lütfen kategori seçin');
      return;
    }
    if (!description.trim()) {
      Alert.alert('Hata', 'Lütfen açıklama girin');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Başarılı', 'İlanınız yayınlanmıştır!', [
        {
          text: 'Tamam',
          onPress: () => {
            setTitle('');
            setPrice('');
            setCategory('');
            setDescription('');
            navigation.goBack();
          },
        },
      ]);
    }, 1500);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Fotoğraf Bölümü */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="image" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Fotoğraf Ekle</Text>
        </View>
        <TouchableOpacity style={styles.imageUploadContainer}>
          <Ionicons name="add-circle" size={48} color="#FF6B35" />
          <Text style={styles.imageUploadText}>Fotoğraf Seç</Text>
          <Text style={styles.imageUploadSubtext}>Cihazdan veya kameradan</Text>
        </TouchableOpacity>
      </View>

      {/* Başlık */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="text" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Başlık</Text>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Örn: iPhone 13 Pro Max, Temiz Durumda"
          placeholderTextColor="#bbb"
          value={title}
          onChangeText={setTitle}
          maxLength={60}
        />
        <Text style={styles.inputCounter}>{title.length}/60</Text>
      </View>

      {/* Fiyat */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="cash" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Fiyat</Text>
        </View>
        <View style={styles.priceInputContainer}>
          <TextInput
            style={styles.priceInput}
            placeholder="0"
            placeholderTextColor="#bbb"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
          <Text style={styles.currencyText}>₺</Text>
        </View>
      </View>

      {/* Kategori */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="apps" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Kategori</Text>
        </View>
        <TouchableOpacity
          style={styles.categorySelector}
          onPress={() => setShowCategoryPicker(!showCategoryPicker)}
        >
          <Text
            style={[
              styles.categorySelectorText,
              !category && styles.categorySelectorPlaceholder,
            ]}
          >
            {category || 'Kategori Seçin'}
          </Text>
          <Ionicons
            name={showCategoryPicker ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#FF6B35"
          />
        </TouchableOpacity>

        {showCategoryPicker && (
          <View style={styles.categoryDropdown}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryOption,
                  category === cat && styles.categoryOptionActive,
                ]}
                onPress={() => {
                  setCategory(cat);
                  setShowCategoryPicker(false);
                }}
              >
                <Text
                  style={[
                    styles.categoryOptionText,
                    category === cat && styles.categoryOptionTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* Açıklama */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Ionicons name="document-text" size={18} color="#FF6B35" />
          <Text style={styles.sectionTitle}>Açıklama</Text>
        </View>
        <TextInput
          style={[styles.input, styles.descriptionInput]}
          placeholder="Ürün durumu, özelikleri ve detaylarını açıklayın..."
          placeholderTextColor="#bbb"
          value={description}
          onChangeText={setDescription}
          multiline
          textAlignVertical="top"
          maxLength={500}
        />
        <Text style={styles.inputCounter}>{description.length}/500</Text>
      </View>

      {/* Diğer Ayarlar */}
      <View style={styles.section}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleContent}>
            <Ionicons name="pricetag" size={18} color="#FF6B35" />
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleLabel}>Pazarlığa Açık</Text>
              <Text style={styles.toggleDesc}>Alıcılardan teklif alın</Text>
            </View>
          </View>
          <View style={styles.toggle}>
            <View style={styles.toggleActive} />
          </View>
        </View>
      </View>

      {/* Yayınla Butonu */}
      <TouchableOpacity
        style={[
          styles.publishBtn,
          loading && styles.publishBtnDisabled,
        ]}
        onPress={handlePublish}
        disabled={loading}
      >
        {loading ? (
          <>
            <ActivityIndicator size="small" color="#fff" />
            <Text style={styles.publishBtnText}>Yayınlanıyor...</Text>
          </>
        ) : (
          <>
            <Ionicons name="checkmark-done" size={20} color="#fff" />
            <Text style={styles.publishBtnText}>İlanı Yayınla</Text>
          </>
        )}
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
  section: {
    backgroundColor: '#fff',
    marginVertical: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
  },
  imageUploadContainer: {
    borderWidth: 2,
    borderColor: '#FF6B35',
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF5F0',
  },
  imageUploadText: {
    fontSize: 15,
    color: '#FF6B35',
    fontWeight: '600',
    marginTop: 12,
  },
  imageUploadSubtext: {
    fontSize: 12,
    color: '#FF6B35',
    marginTop: 6,
    opacity: 0.7,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
    backgroundColor: '#f9f9f9',
  },
  inputCounter: {
    fontSize: 11,
    color: '#999',
    marginTop: 6,
    textAlign: 'right',
  },
  priceInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    paddingRight: 14,
    overflow: 'hidden',
  },
  priceInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#333',
  },
  currencyText: {
    fontSize: 15,
    color: '#FF6B35',
    fontWeight: '700',
  },
  categorySelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#f9f9f9',
  },
  categorySelectorText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  categorySelectorPlaceholder: {
    color: '#bbb',
  },
  categoryDropdown: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  categoryOption: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  categoryOptionActive: {
    backgroundColor: '#FFE4D6',
  },
  categoryOptionText: {
    fontSize: 14,
    color: '#333',
  },
  categoryOptionTextActive: {
    color: '#FF6B35',
    fontWeight: '600',
  },
  descriptionInput: {
    height: 140,
    paddingTop: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  toggleTextContainer: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333',
  },
  toggleDesc: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  toggle: {
    width: 54,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignSelf: 'flex-end',
  },
  publishBtn: {
    backgroundColor: '#FF6B35',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    elevation: 3,
    shadowColor: '#FF6B35',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  publishBtnDisabled: {
    opacity: 0.7,
  },
  publishBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  bottomPadding: {
    height: 20,
  },
});

export default PostListingScreen;
