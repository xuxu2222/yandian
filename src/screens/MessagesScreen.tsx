import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { messages } from '../data/mockData';
import type { Message } from '../data/mockData';

function MessageItem({ message }: { message: Message }) {
  return (
    <TouchableOpacity style={styles.messageItem}>
      <View style={[styles.messageIcon, message.type === 'system' ? styles.systemIcon : styles.partnerIcon]}>
        <Text style={styles.messageIconText}>
          {message.type === 'system' ? '🔔' : '💬'}
        </Text>
      </View>
      <View style={styles.messageContent}>
        <View style={styles.messageHeader}>
          <Text style={styles.messageTitle}>{message.title}</Text>
          <Text style={styles.messageTime}>{message.time}</Text>
        </View>
        <Text style={styles.messageBody} numberOfLines={2}>
          {message.content}
        </Text>
      </View>
      {message.unread && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
}

export default function MessagesScreen() {
  const unreadCount = messages.filter((m) => m.unread).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>消息</Text>
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount}</Text>
          </View>
        )}
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  badge: {
    backgroundColor: '#E85D3F',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: 10,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  messageIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  systemIcon: {
    backgroundColor: '#FFF3E0',
  },
  partnerIcon: {
    backgroundColor: '#E3F2FD',
  },
  messageIconText: {
    fontSize: 20,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  messageTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  messageTime: {
    fontSize: 12,
    color: '#999',
  },
  messageBody: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E85D3F',
    marginLeft: 8,
  },
});
