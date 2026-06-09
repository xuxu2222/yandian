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
import { userProfile, badges, trainingRecords, microCourses } from '../data/mockData';
import type { Badge, TrainingRecord, MicroCourse } from '../data/mockData';

const { width } = Dimensions.get('window');

function StatCard({ label, value, unit }: { label: string; value: string | number; unit?: string }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statCardValue}>
        {value}
        {unit && <Text style={styles.statCardUnit}>{unit}</Text>}
      </Text>
      <Text style={styles.statCardLabel}>{label}</Text>
    </View>
  );
}

function BadgeItem({ badge }: { badge: Badge }) {
  return (
    <View style={[styles.badgeItem, !badge.earned && styles.badgeItemLocked]}>
      <Text style={[styles.badgeIcon, !badge.earned && styles.badgeIconLocked]}>
        {badge.icon}
      </Text>
      <Text style={[styles.badgeName, !badge.earned && styles.badgeNameLocked]}>
        {badge.name}
      </Text>
      <Text style={styles.badgeDesc} numberOfLines={2}>
        {badge.description}
      </Text>
      {badge.earned && badge.earnedDate && (
        <Text style={styles.badgeDate}>{badge.earnedDate}</Text>
      )}
      {!badge.earned && (
        <View style={styles.lockedOverlay}>
          <Text style={styles.lockedText}>🔒</Text>
        </View>
      )}
    </View>
  );
}

function CourseProgressItem({ course }: { course: MicroCourse }) {
  return (
    <View style={styles.progressItem}>
      <Image source={{ uri: course.thumbnail }} style={styles.progressThumb} />
      <View style={styles.progressInfo}>
        <Text style={styles.progressTitle}>{course.title}</Text>
        <Text style={styles.progressMeta}>
          {course.category} · {course.difficulty}
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '60%' }]} />
        </View>
        <Text style={styles.progressPercent}>60%</Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState<'stats' | 'badges' | 'courses' | 'gear'>('stats');
  const profile = userProfile;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>{profile.level}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.settingsBtn}>
            <Text style={styles.settingsIcon}>⚙️</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard label="总训练次数" value={profile.totalSessions} />
          <StatCard label="本月打卡" value={profile.monthlyStreak} unit="天" />
          <StatCard label="最高完攀" value={profile.highestGrade} />
          <StatCard label="常去岩馆" value={profile.favoriteGym} />
        </View>

        {/* Tabs */}
        <View style={styles.tabBar}>
          {[
            { key: 'stats' as const, label: '数据' },
            { key: 'badges' as const, label: '徽章' },
            { key: 'courses' as const, label: '课程' },
            { key: 'gear' as const, label: '装备' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        {activeTab === 'stats' && (
          <View style={styles.tabContent}>
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>近6次训练</Text>
              {trainingRecords.slice(0, 6).map((record) => (
                <View key={record.id} style={styles.recordRow}>
                  <Text style={styles.recordDate}>{record.date.slice(5)}</Text>
                  <View style={styles.recordBar}>
                    <View
                      style={[
                        styles.recordBarFill,
                        { width: `${record.score * 10}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.recordScore}>{record.score}分</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'badges' && (
          <View style={styles.tabContent}>
            <View style={styles.badgesGrid}>
              {badges.map((badge) => (
                <BadgeItem key={badge.id} badge={badge} />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'courses' && (
          <View style={styles.tabContent}>
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>学习中</Text>
              {microCourses.slice(0, 2).map((course) => (
                <CourseProgressItem key={course.id} course={course} />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'gear' && (
          <View style={styles.tabContent}>
            <View style={styles.sectionCard}>
              <Text style={styles.sectionTitle}>我的装备</Text>
              <View style={styles.gearItem}>
                <Text style={styles.gearEmoji}>👟</Text>
                <View style={styles.gearInfo}>
                  <Text style={styles.gearName}>
                    {profile.shoes.brand} {profile.shoes.model}
                  </Text>
                  <Text style={styles.gearDetail}>
                    已使用 {profile.shoes.usageDays} 天
                  </Text>
                  <View style={styles.gearProgressBar}>
                    <View
                      style={[
                        styles.gearProgressFill,
                        {
                          width: `${Math.min((profile.shoes.usageDays / 365) * 100, 100)}%`,
                          backgroundColor:
                            profile.shoes.usageDays > 300 ? '#C62828' : '#EF6C00',
                        },
                      ]}
                    />
                  </View>
                  {profile.shoes.usageDays > 300 && (
                    <Text style={styles.gearWarning}>⚠️ 建议更换鞋底</Text>
                  )}
                </View>
              </View>
            </View>
          </View>
        )}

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
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  levelBadge: {
    backgroundColor: '#E85D3F20',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  levelText: {
    fontSize: 13,
    color: '#E85D3F',
    fontWeight: '600',
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIcon: {
    fontSize: 18,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  statCard: {
    width: (width - 48) / 2,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 4,
    marginBottom: 8,
  },
  statCardValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#E85D3F',
    marginBottom: 4,
  },
  statCardUnit: {
    fontSize: 12,
    color: '#999',
    fontWeight: '400',
  },
  statCardLabel: {
    fontSize: 12,
    color: '#666',
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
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
    paddingTop: 16,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 14,
  },
  recordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  recordDate: {
    width: 50,
    fontSize: 12,
    color: '#666',
  },
  recordBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    marginHorizontal: 10,
  },
  recordBarFill: {
    height: '100%',
    backgroundColor: '#E85D3F',
    borderRadius: 4,
  },
  recordScore: {
    width: 40,
    fontSize: 12,
    color: '#E85D3F',
    fontWeight: '600',
    textAlign: 'right',
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeItem: {
    width: (width - 56) / 3,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  badgeItemLocked: {
    opacity: 0.6,
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  badgeIconLocked: {
    opacity: 0.4,
  },
  badgeName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
    textAlign: 'center',
  },
  badgeNameLocked: {
    color: '#999',
  },
  badgeDesc: {
    fontSize: 10,
    color: '#999',
    textAlign: 'center',
  },
  badgeDate: {
    fontSize: 10,
    color: '#E85D3F',
    marginTop: 4,
  },
  lockedOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  lockedText: {
    fontSize: 14,
  },
  progressItem: {
    flexDirection: 'row',
    marginBottom: 14,
  },
  progressThumb: {
    width: 80,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  progressMeta: {
    fontSize: 11,
    color: '#999',
    marginBottom: 6,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#F0F0F0',
    borderRadius: 3,
    marginBottom: 4,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#E85D3F',
    borderRadius: 3,
  },
  progressPercent: {
    fontSize: 11,
    color: '#E85D3F',
    fontWeight: '600',
  },
  gearItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gearEmoji: {
    fontSize: 40,
    marginRight: 14,
  },
  gearInfo: {
    flex: 1,
  },
  gearName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  gearDetail: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },
  gearProgressBar: {
    height: 8,
    backgroundColor: '#F0F0F0',
    borderRadius: 4,
    marginBottom: 6,
  },
  gearProgressFill: {
    height: '100%',
    borderRadius: 4,
  },
  gearWarning: {
    fontSize: 12,
    color: '#C62828',
    fontWeight: '600',
  },
});
