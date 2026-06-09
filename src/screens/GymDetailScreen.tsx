import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useGyms } from '../context/GymsContext';
import type { Route as ClimbingRoute, PartnerPost } from '../data/mockData';

const { width } = Dimensions.get('window');

const CROWD_COLORS = {
  free: { bg: '#E8F5E9', text: '#2E7D32', label: '空闲' },
  moderate: { bg: '#FFF3E0', text: '#EF6C00', label: '适中' },
  crowded: { bg: '#FFEBEE', text: '#C62828', label: '拥挤' },
};

function CrowdChart({ data }: { data: number[] }) {
  const maxVal = Math.max(...data);
  const hours = ['8:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

  return (
    <View style={styles.chartContainer}>
      <View style={styles.chartBars}>
        {data.map((val, idx) => (
          <View key={idx} style={styles.chartBarWrapper}>
            <View
              style={[
                styles.chartBar,
                {
                  height: (val / maxVal) * 80,
                  backgroundColor:
                    val > 70 ? '#C62828' : val > 40 ? '#EF6C00' : '#2E7D32',
                },
              ]}
            />
            <Text style={styles.chartHour}>{hours[idx % hours.length]}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function RouteItem({ route }: { route: ClimbingRoute }) {
  return (
    <View style={styles.routeItem}>
      <View style={[styles.routeColor, { backgroundColor: route.color }]} />
      <View style={styles.routeInfo}>
        <View style={styles.routeHeader}>
          <Text style={styles.routeGrade}>{route.grade}</Text>
          <Text style={styles.routeSetter}>定线: {route.setter}</Text>
        </View>
        <Text style={styles.routeStyle}>{route.style}</Text>
        <View style={styles.routeMeta}>
          <Text style={styles.routeBeta}>💬 {route.betaCount}条beta</Text>
          {route.completed && (
            <View style={styles.completedBadge}>
              <Text style={styles.completedText}>✓ 已完攀</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

function PartnerPostItem({ post }: { post: PartnerPost }) {
  return (
    <View style={styles.partnerItem}>
      <View style={styles.partnerHeader}>
        <View style={styles.partnerAvatar}>
          <Text style={styles.partnerAvatarText}>{post.userName[0]}</Text>
        </View>
        <View style={styles.partnerInfo}>
          <Text style={styles.partnerName}>{post.userName}</Text>
          <Text style={styles.partnerLevel}>{post.userLevel}</Text>
        </View>
        <View style={styles.partnerTypeBadge}>
          <Text style={styles.partnerTypeText}>{post.type}</Text>
        </View>
      </View>
      <Text style={styles.partnerMessage}>{post.message}</Text>
      <View style={styles.partnerFooter}>
        <Text style={styles.partnerTime}>🕐 {post.timeSlot}</Text>
        <Text style={styles.partnerCount}>
          {post.joined}/{post.maxMembers}人已加入
        </Text>
      </View>
      <TouchableOpacity style={styles.joinBtn}>
        <Text style={styles.joinBtnText}>加入</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function GymDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { gyms } = useGyms();
  const [activeTab, setActiveTab] = useState<'routes' | 'partner' | 'facilities'>('routes');

  const gym = gyms.find((g) => g.id === route.params?.gymId);

  if (!gym) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>岩馆未找到</Text>
      </SafeAreaView>
    );
  }

  const colors = CROWD_COLORS[gym.crowdLevel];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.headerImageContainer}>
          <Image source={{ uri: gym.image }} style={styles.headerImage} />
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backBtnText}>←</Text>
          </TouchableOpacity>
        </View>

        {/* Gym Info */}
        <View style={styles.infoCard}>
          <View style={styles.infoHeader}>
            <View>
              <Text style={styles.gymName}>{gym.name}</Text>
              <Text style={styles.gymAddress}>{gym.address}</Text>
            </View>
            <View style={[styles.crowdBadge, { backgroundColor: colors.bg }]}>
              <View style={[styles.crowdDot, { backgroundColor: colors.text }]} />
              <Text style={[styles.crowdText, { color: colors.text }]}>{colors.label}</Text>
            </View>
          </View>
          <View style={styles.infoMeta}>
            <Text style={styles.metaItem}>⭐ {gym.rating}</Text>
            <Text style={styles.metaItem}>📍 {gym.distance}</Text>
            <Text style={styles.metaItem}>🆕 {gym.newRoutesCount}条新线</Text>
          </View>
          <View style={styles.tagRow}>
            {gym.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Crowd Chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>今日拥挤趋势</Text>
          <CrowdChart data={gym.crowdHistory} />
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'routes' && styles.tabActive]}
            onPress={() => setActiveTab('routes')}
          >
            <Text style={[styles.tabText, activeTab === 'routes' && styles.tabTextActive]}>
              线路库
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'partner' && styles.tabActive]}
            onPress={() => setActiveTab('partner')}
          >
            <Text style={[styles.tabText, activeTab === 'partner' && styles.tabTextActive]}>
              约伴
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'facilities' && styles.tabActive]}
            onPress={() => setActiveTab('facilities')}
          >
            <Text style={[styles.tabText, activeTab === 'facilities' && styles.tabTextActive]}>
              设施
            </Text>
          </TouchableOpacity>
        </View>

        {/* Tab Content */}
        {activeTab === 'routes' && (
          <View style={styles.tabContent}>
            {gym.routes.map((r) => (
              <RouteItem key={r.id} route={r} />
            ))}
          </View>
        )}

        {activeTab === 'partner' && (
          <View style={styles.tabContent}>
            {gym.partnerPosts.length > 0 ? (
              gym.partnerPosts.map((p) => <PartnerPostItem key={p.id} post={p} />)
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>暂无约伴请求</Text>
                <TouchableOpacity style={styles.createPartnerBtn}>
                  <Text style={styles.createPartnerText}>发起约伴</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}

        {activeTab === 'facilities' && (
          <View style={styles.tabContent}>
            <View style={styles.facilitiesGrid}>
              {gym.facilities.map((f) => (
                <View key={f} style={styles.facilityItem}>
                  <Text style={styles.facilityIcon}>🏢</Text>
                  <Text style={styles.facilityName}>{f}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Action */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.partnerBtn}>
          <Text style={styles.partnerBtnText}>🤝 在这约人一起爬</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerImageContainer: {
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: 200,
  },
  backBtn: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: '#FFF',
    fontSize: 18,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    marginTop: -30,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  gymName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  gymAddress: {
    fontSize: 13,
    color: '#666',
  },
  crowdBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  crowdDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  crowdText: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoMeta: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  metaItem: {
    fontSize: 12,
    color: '#666',
    marginRight: 14,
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
  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
  },
  chartBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
  },
  chartBarWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: 20,
    borderRadius: 4,
    minHeight: 4,
  },
  chartHour: {
    fontSize: 10,
    color: '#999',
    marginTop: 6,
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#E85D3F',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  tabTextActive: {
    color: '#E85D3F',
    fontWeight: '700',
  },
  tabContent: {
    paddingHorizontal: 16,
  },
  routeItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  routeColor: {
    width: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  routeInfo: {
    flex: 1,
  },
  routeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  routeGrade: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginRight: 10,
  },
  routeSetter: {
    fontSize: 12,
    color: '#999',
  },
  routeStyle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 6,
  },
  routeMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeBeta: {
    fontSize: 12,
    color: '#666',
    marginRight: 10,
  },
  completedBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  completedText: {
    fontSize: 11,
    color: '#2E7D32',
    fontWeight: '600',
  },
  partnerItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  partnerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  partnerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E85D3F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerAvatarText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
  partnerInfo: {
    flex: 1,
    marginLeft: 10,
  },
  partnerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  partnerLevel: {
    fontSize: 12,
    color: '#999',
  },
  partnerTypeBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  partnerTypeText: {
    fontSize: 11,
    color: '#EF6C00',
    fontWeight: '600',
  },
  partnerMessage: {
    fontSize: 13,
    color: '#333',
    marginBottom: 8,
  },
  partnerFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  partnerTime: {
    fontSize: 12,
    color: '#666',
  },
  partnerCount: {
    fontSize: 12,
    color: '#E85D3F',
  },
  joinBtn: {
    backgroundColor: '#E85D3F',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  joinBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    marginBottom: 16,
  },
  createPartnerBtn: {
    backgroundColor: '#E85D3F',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
  },
  createPartnerText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  facilitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  facilityItem: {
    width: (width - 64) / 3,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    marginRight: 10,
  },
  facilityIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  facilityName: {
    fontSize: 12,
    color: '#666',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  partnerBtn: {
    backgroundColor: '#E85D3F',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  partnerBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
