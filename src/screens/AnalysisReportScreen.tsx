import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { analysisReport, microCourses } from '../data/mockData';

export default function AnalysisReportScreen() {
  const navigation = useNavigation<any>();
  const report = analysisReport;

  const recommendedCourses = microCourses.filter((c) =>
    report.recommendations.some((r) => r.courseId === c.id)
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI分析报告</Text>
        <View style={{ width: 30 }} />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Overall Score */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreCircle}>
            <Text style={styles.scoreValue}>{report.overallScore}</Text>
            <Text style={styles.scoreLabel}>综合评分</Text>
          </View>
          <View style={styles.scoreDetails}>
            <View style={styles.scoreItem}>
              <Text style={styles.scoreItemLabel}>流畅度</Text>
              <Text style={styles.scoreItemValue}>{report.fluidity}</Text>
            </View>
          </View>
        </View>

        {/* Radar Chart */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>能力雷达图</Text>
          <View style={styles.radarContainer}>
            {report.dimensions.map((dim, idx) => {
              const maxScore = 10;
              const radius = 80;
              const angle = (idx * 60 - 90) * (Math.PI / 180);
              const length = (dim.score / maxScore) * radius;
              const x = 100 + Math.cos(angle) * length;
              const y = 100 + Math.sin(angle) * length;
              const isWeak = dim.score < 7;

              return (
                <View key={dim.name} style={[styles.radarPoint, { left: x - 8, top: y - 8 }]}>
                  <View style={[styles.radarDot, isWeak && styles.radarDotWeak]} />
                </View>
              );
            })}
            <View style={styles.radarCircle} />
            <View style={[styles.radarCircle, styles.radarCircle2]} />
            <View style={[styles.radarCircle, styles.radarCircle3]} />
            <View style={[styles.radarCircle, styles.radarCircle4]} />
            {report.dimensions.map((dim, idx) => {
              const angle = (idx * 60 - 90) * (Math.PI / 180);
              const labelRadius = 95;
              const x = 100 + Math.cos(angle) * labelRadius;
              const y = 100 + Math.sin(angle) * labelRadius;
              const isWeak = dim.score < 7;
              return (
                <View
                  key={dim.name}
                  style={[
                    styles.radarLabelContainer,
                    { left: x - 35, top: y - 12 },
                  ]}
                >
                  <Text style={[styles.radarLabel, isWeak && styles.radarLabelWeak]}>
                    {dim.name}
                  </Text>
                  <Text style={[styles.radarScore, isWeak && styles.radarScoreWeak]}>
                    {dim.score}
                  </Text>
                </View>
              );
            })}
          </View>
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
              <Text style={styles.legendText}>达标</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: '#F44336' }]} />
              <Text style={styles.legendText}>需加强</Text>
            </View>
          </View>
        </View>

        {/* Action Tags */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>动作分析</Text>
          {report.actionTags.map((tag, idx) => (
            <View key={idx} style={styles.actionItem}>
              <View
                style={[
                  styles.actionBadge,
                  tag.severity === 'warning' ? styles.actionWarning : styles.actionInfo,
                ]}
              >
                <Text
                  style={[
                    styles.actionBadgeText,
                    tag.severity === 'warning' ? styles.actionWarningText : styles.actionInfoText,
                  ]}
                >
                  {tag.severity === 'warning' ? '⚠️' : 'ℹ️'}
                </Text>
              </View>
              <View style={styles.actionContent}>
                <Text style={styles.actionTag}>{tag.tag}</Text>
                <Text style={styles.actionTime}>时间点: {tag.timestamp}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Recommendations */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>推荐微课</Text>
          {recommendedCourses.map((course) => {
            const reason = report.recommendations.find((r) => r.courseId === course.id)?.reason;
            return (
              <View key={course.id} style={styles.courseItem}>
                <Image source={{ uri: course.thumbnail }} style={styles.courseThumb} />
                <View style={styles.courseInfo}>
                  <Text style={styles.courseTitle}>{course.title}</Text>
                  <Text style={styles.courseMeta}>
                    {course.category} · {course.duration}
                  </Text>
                  {reason && <Text style={styles.courseReason}>💡 {reason}</Text>}
                </View>
                <TouchableOpacity style={styles.addBtn}>
                  <Text style={styles.addBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        {/* Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚠️ AI建议仅供参考，请结合实际情况和教练指导进行训练
          </Text>
        </View>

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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backBtn: {
    fontSize: 20,
    color: '#333',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  scoreCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  scoreCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#E85D3F',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  scoreValue: {
    fontSize: 36,
    fontWeight: '700',
    color: '#E85D3F',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  scoreDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  scoreItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  scoreItemLabel: {
    fontSize: 14,
    color: '#666',
  },
  scoreItemValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#E85D3F',
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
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
    marginBottom: 16,
  },
  radarContainer: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    position: 'relative',
  },
  radarCircle: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    top: 80,
    left: 80,
  },
  radarCircle2: {
    width: 80,
    height: 80,
    borderRadius: 40,
    top: 60,
    left: 60,
  },
  radarCircle3: {
    width: 120,
    height: 120,
    borderRadius: 60,
    top: 40,
    left: 40,
  },
  radarCircle4: {
    width: 160,
    height: 160,
    borderRadius: 80,
    top: 20,
    left: 20,
  },
  radarPoint: {
    position: 'absolute',
    zIndex: 10,
  },
  radarDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  radarDotWeak: {
    backgroundColor: '#F44336',
  },
  radarLabelContainer: {
    position: 'absolute',
    alignItems: 'center',
    width: 70,
  },
  radarLabel: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  radarLabelWeak: {
    color: '#F44336',
    fontWeight: '600',
  },
  radarScore: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333',
    marginTop: 2,
  },
  radarScoreWeak: {
    color: '#F44336',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  actionBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  actionWarning: {
    backgroundColor: '#FFF3E0',
  },
  actionInfo: {
    backgroundColor: '#E3F2FD',
  },
  actionBadgeText: {
    fontSize: 14,
  },
  actionWarningText: {
    color: '#EF6C00',
  },
  actionInfoText: {
    color: '#1976D2',
  },
  actionContent: {
    flex: 1,
  },
  actionTag: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  actionTime: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  courseThumb: {
    width: 70,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  courseMeta: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  courseReason: {
    fontSize: 11,
    color: '#E85D3F',
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E85D3F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  disclaimer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  disclaimerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    lineHeight: 18,
  },
});
