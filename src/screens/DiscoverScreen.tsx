import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useGyms } from '../context/GymsContext';
import type { Gym, NewRouteFeed } from '../data/mockData';

const { width } = Dimensions.get('window');

const CROWD_COLORS = {
  free: { bg: '#E8F5E9', text: '#2E7D32', label: '空闲' },
  moderate: { bg: '#FFF3E0', text: '#EF6C00', label: '适中' },
  crowded: { bg: '#FFEBEE', text: '#C62828', label: '拥挤' },
};

function CrowdBadge({ level, waitTime }: { level: Gym['crowdLevel']; waitTime: string }) {
  const colors = CROWD_COLORS[level];
  return (
    <View style={[styles.crowdBadge, { backgroundColor: colors.bg }]}>
      <View style={[styles.crowdDot, { backgroundColor: colors.text }]} />
      <Text style={[styles.crowdLabel, { color: colors.text }]}>{colors.label}</Text>
      <Text style={[styles.waitTime, { color: colors.text }]}>{waitTime}</Text>
    </View>
  );
}

function GymCard({ gym }: { gym: Gym }) {
  const navigation = useNavigation<any>();
  const colors = CROWD_COLORS[gym.crowdLevel];

  return (
    <TouchableOpacity
      style={styles.gymCard}
      onPress={() => navigation.navigate('GymDetail', { gymId: gym.id })}
    >
      <Image source={{ uri: gym.image }} style={styles.gymImage} />
      <View style={styles.gymContent}>
        <View style={styles.gymHeader}>
          <Text style={styles.gymName}>{gym.name}</Text>
          <View style={[styles.crowdMini, { backgroundColor: colors.bg }]}>
            <View style={[styles.crowdDotMini, { backgroundColor: colors.text }]} />
            <Text style={[styles.crowdMiniText, { color: colors.text }]}>{colors.label}</Text>
          </View>
        </View>
        <Text style={styles.gymAddress}>{gym.address}</Text>
        <View style={styles.gymMeta}>
          <Text style={styles.gymDistance}>📍 {gym.distance}</Text>
          <Text style={styles.gymRating}>⭐ {gym.rating}</Text>
          <Text style={styles.newRoutes}>🆕 {gym.newRoutesCount}条新线</Text>
        </View>
        <View style={styles.tagRow}>
          {gym.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </TouchableOpacity>
  );
}

function RouteFeedCard({ feed }: { feed: NewRouteFeed }) {
  const [expanded, setExpanded] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);

  return (
    <View style={styles.feedCard}>
      <View style={styles.feedHeader}>
        <Image source={{ uri: feed.gymAvatar }} style={styles.feedAvatar} />
        <View style={styles.feedHeaderText}>
          <Text style={styles.feedGymName}>{feed.gymName}</Text>
          <Text style={styles.feedTime}>{feed.updateTime}</Text>
        </View>
      </View>
      <Text style={styles.feedTitle}>
        刚刚更新了 <Text style={styles.feedHighlight}>{feed.routeCount}</Text> 条
        <Text style={styles.feedHighlight}> {feed.difficultyRange}</Text> 线
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.previewScroll}>
        {feed.previewImages.map((img, idx) => (
          <Image key={idx} source={{ uri: img }} style={styles.previewImage} />
        ))}
      </ScrollView>
      <TouchableOpacity onPress={() => setExpanded(!expanded)}>
        <Text style={styles.expandText}>{expanded ? '收起 ▲' : '查看难度分布 ▼'}</Text>
      </TouchableOpacity>
      {expanded && (
        <View style={styles.distributionContainer}>
          <View style={styles.distributionRow}>
            {feed.difficultyDistribution.map((d) => (
              <View key={d.grade} style={styles.distItem}>
                <View style={[styles.distBar, { height: d.count * 12 }]} />
                <Text style={styles.distGrade}>{d.grade}</Text>
                <Text style={styles.distCount}>{d.count}</Text>
              </View>
            ))}
          </View>
          <View style={styles.styleRow}>
            {feed.setterStyle.map((style) => (
              <View key={style} style={styles.styleTag}>
                <Text style={styles.styleTagText}>{style}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
      {feed.upcomingReset && (
        <View style={styles.upcomingRow}>
          <Text style={styles.upcomingText}>📢 {feed.upcomingReset}</Text>
          <TouchableOpacity
            style={[styles.remindBtn, reminderSet && styles.remindBtnActive]}
            onPress={() => setReminderSet(!reminderSet)}
          >
            <Text style={[styles.remindBtnText, reminderSet && styles.remindBtnTextActive]}>
              {reminderSet ? '已提醒' : '提醒我'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

export default function DiscoverScreen() {
  const { gyms, newRoutesFeed, viewMode, setViewMode } = useGyms();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const filteredGyms = gyms.filter(
    (g) =>
      g.name.includes(searchQuery) ||
      g.address.includes(searchQuery) ||
      g.tags.some((t) => t.includes(searchQuery))
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Header */}
      <View style={styles.header}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="搜索岩馆名或地址"
            placeholderTextColor="#999"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity
          style={styles.viewToggle}
          onPress={() => setViewMode(viewMode === 'list' ? 'map' : 'list')}
        >
          <Text style={styles.viewToggleText}>{viewMode === 'list' ? '🗺️' : '📋'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Crowd Capsule Bar */}
        <View style={styles.capsuleSection}>
          <Text style={styles.sectionTitle}>为你推荐</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.capsuleScroll}>
            {filteredGyms.map((gym) => (
              <TouchableOpacity
                key={gym.id}
                style={styles.capsuleCard}
                onPress={() => navigation.navigate('GymDetail', { gymId: gym.id })}
              >
                <Text style={styles.capsuleName}>{gym.name}</Text>
                <CrowdBadge level={gym.crowdLevel} waitTime={gym.waitTime} />
                <Text style={styles.capsuleDistance}>📍 {gym.distance}</Text>
                <Text style={styles.capsuleNew}>🆕 {gym.newRoutesCount}条新线</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* New Routes Feed */}
        <View style={styles.feedSection}>
          <Text style={styles.sectionTitle}>新线情报</Text>
          {newRoutesFeed.map((feed) => (
            <RouteFeedCard key={feed.id} feed={feed} />
          ))}
        </View>

        {/* Gym List */}
        <View style={styles.listSection}>
          <Text style={styles.sectionTitle}>附近岩馆</Text>
          {filteredGyms.map((gym) => (
            <GymCard key={gym.id} gym={gym} />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Partner Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setShowPartnerModal(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Partner Post Modal */}
      <Modal visible={showPartnerModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>发起约伴</Text>
              <TouchableOpacity onPress={() => setShowPartnerModal(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.modalBody}>
              <TouchableOpacity style={styles.partnerTypeBtn}>
                <Text style={styles.partnerTypeEmoji}>🤝</Text>
                <Text style={styles.partnerTypeText}>一起磕线</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.partnerTypeBtn}>
                <Text style={styles.partnerTypeEmoji}>🛡️</Text>
                <Text style={styles.partnerTypeText}>保护搭档</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.partnerTypeBtn}>
                <Text style={styles.partnerTypeEmoji}>🏔️</Text>
                <Text style={styles.partnerTypeText}>野攀搭子</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 40,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  viewToggle: {
    marginLeft: 12,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewToggleText: {
    fontSize: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  capsuleSection: {
    padding: 16,
  },
  capsuleScroll: {
    flexDirection: 'row',
  },
  capsuleCard: {
    width: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  capsuleName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  crowdBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  crowdDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  crowdLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginRight: 6,
  },
  waitTime: {
    fontSize: 11,
    opacity: 0.8,
  },
  capsuleDistance: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  capsuleNew: {
    fontSize: 12,
    color: '#E85D3F',
    fontWeight: '600',
  },
  feedSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  feedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  feedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  feedAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  feedHeaderText: {
    flex: 1,
  },
  feedGymName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  feedTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  feedTitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
    lineHeight: 20,
  },
  feedHighlight: {
    color: '#E85D3F',
    fontWeight: '700',
  },
  previewScroll: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  previewImage: {
    width: 100,
    height: 140,
    borderRadius: 10,
    marginRight: 8,
  },
  expandText: {
    fontSize: 13,
    color: '#E85D3F',
    fontWeight: '600',
  },
  distributionContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  distributionRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 80,
    marginBottom: 12,
  },
  distItem: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  distBar: {
    width: 24,
    backgroundColor: '#E85D3F',
    borderRadius: 4,
    minHeight: 4,
  },
  distGrade: {
    fontSize: 11,
    color: '#666',
    marginTop: 4,
  },
  distCount: {
    fontSize: 10,
    color: '#999',
  },
  styleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  styleTag: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 6,
  },
  styleTagText: {
    fontSize: 12,
    color: '#EF6C00',
    fontWeight: '500',
  },
  upcomingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  upcomingText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
  },
  remindBtn: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  remindBtnActive: {
    backgroundColor: '#E85D3F',
  },
  remindBtnText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  remindBtnTextActive: {
    color: '#FFFFFF',
  },
  listSection: {
    paddingHorizontal: 16,
  },
  gymCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  gymImage: {
    width: '100%',
    height: 160,
  },
  gymContent: {
    padding: 14,
  },
  gymHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  gymName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  crowdMini: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  crowdDotMini: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  crowdMiniText: {
    fontSize: 11,
    fontWeight: '600',
  },
  gymAddress: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  gymMeta: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  gymDistance: {
    fontSize: 12,
    color: '#666',
    marginRight: 12,
  },
  gymRating: {
    fontSize: 12,
    color: '#666',
    marginRight: 12,
  },
  newRoutes: {
    fontSize: 12,
    color: '#E85D3F',
    fontWeight: '600',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  tagText: {
    fontSize: 12,
    color: '#666',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E85D3F',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#E85D3F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  modalClose: {
    fontSize: 20,
    color: '#999',
  },
  modalBody: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  partnerTypeBtn: {
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 20,
    width: 100,
  },
  partnerTypeEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  partnerTypeText: {
    fontSize: 13,
    color: '#333',
    fontWeight: '600',
  },
});
