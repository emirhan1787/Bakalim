import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MESSAGES_DATA = [
  {
    id: '1',
    senderName: 'Ahmet Yılmaz',
    lastMessage: 'Hala satışta mı? İyi durumda mı?',
    timestamp: '2 dakika önce',
    unread: true,
    avatar: 'A',
  },
  {
    id: '2',
    senderName: 'Fatih Kaya',
    lastMessage: 'Anlaşma tamam, teşekkürler. Pozitif yorum bıraktım.',
    timestamp: '1 saat önce',
    unread: false,
    avatar: 'F',
  },
  {
    id: '3',
    senderName: 'Meryem Demir',
    lastMessage: 'Pazarlık yapılabilir mi? 50K verebilirim.',
    timestamp: '3 saat önce',
    unread: true,
    avatar: 'M',
  },
  {
    id: '4',
    senderName: 'Can Erdoğan',
    lastMessage: 'Ürün nasıl durumda? Ekstra aksesuarları var mı?',
    timestamp: 'Dün',
    unread: false,
    avatar: 'C',
  },
  {
    id: '5',
    senderName: 'Zeynep Acar',
    lastMessage: 'Kargo gönderebilir misiniz? Nereden kargo alınır?',
    timestamp: '2 gün önce',
    unread: false,
    avatar: 'Z',
  },
];

const MessagesScreen = ({ navigation }) => {
  const [messages, setMessages] = useState(MESSAGES_DATA);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMessages = searchQuery
    ? messages.filter((msg) =>
        msg.senderName.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : messages;

  const handleDeleteMessage = (id) => {
    Alert.alert('Sil', 'Bu sohbeti silmek istiyor musunuz?', [
      { text: 'İptal', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: () => {
          setMessages(messages.filter((msg) => msg.id !== id));
        },
      },
    ]);
  };

  const renderMessageItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.messageCard, item.unread && styles.messageCardUnread]}
      onPress={() => Alert.alert(item.senderName, 'Sohbet şimdi' + ' açılacak')}
      onLongPress={() => handleDeleteMessage(item.id)}
    >
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{item.avatar}</Text>
        </View>
        {item.unread && <View style={styles.unreadIndicator} />}
      </View>

      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text
            style={[
              styles.senderName,
              item.unread && styles.senderNameUnread,
            ]}
          >
            {item.senderName}
          </Text>
          <Text style={styles.timestamp}>{item.timestamp}</Text>
        </View>
        <Text
          style={[
            styles.lastMessage,
            item.unread && styles.lastMessageUnread,
          ]}
          numberOfLines={1}
        >
          {item.lastMessage}
        </Text>
      </View>

      <Ionicons name="chevron-forward-outline" size={20} color="#ddd" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Başlık */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mesajlar</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Ionicons name="create-outline" size={22} color="#FF6B35" />
        </TouchableOpacity>
      </View>

      {/* Arama */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={18} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Mesaj ara..."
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

      {/* Mesaj Listesi */}
      {filteredMessages.length > 0 ? (
        <FlatList
          data={filteredMessages}
          renderItem={renderMessageItem}
          keyExtractor={(item) => item.id}
          scrollEnabled
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="chatbubbles-outline" size={64} color="#ddd" />
          <Text style={styles.emptyTitle}>Mesaj Bulunamadı</Text>
          <Text style={styles.emptySubtitle}>
            {searchQuery ? 'Arama sonucu bulunamadı' : 'Henüz mesajınız yok'}
          </Text>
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
  header: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
  },
  headerButton: {
    padding: 8,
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
    fontSize: 14,
    color: '#333',
    padding: 0,
  },
  messageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomColor: '#e0e0e0',
    borderBottomWidth: 1,
  },
  messageCardUnread: {
    backgroundColor: '#FFF8F5',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FF6B35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  unreadIndicator: {
    position: 'absolute',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FF6B35',
    bottom: 0,
    right: 0,
    borderWidth: 3,
    borderColor: '#fff',
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  senderName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  senderNameUnread: {
    color: '#333',
    fontWeight: '700',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  lastMessage: {
    fontSize: 13,
    color: '#999',
    lineHeight: 18,
  },
  lastMessageUnread: {
    color: '#333',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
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
  },
});

export default MessagesScreen;
