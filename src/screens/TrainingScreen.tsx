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
import { useNavigation } from '@react-navigation/native';
import { Calendar } from 'react-native-calendars';
import { trainingRecords, microCourses, analysisReport } from '../data/mockData';
import type { TrainingRecord, MicroCourse } from '../data/mockData';

const { width } = Dimensions.get('window');

function TrainingHeader({ records }: { records: TrainingRecord[] }) {
  const todayCount = records.filter(r => r.date === '2026-06-08').length;
  const monthDays = new Set(records.map(r => r.date)).size;
  const avgScore = (records.reduce((sum, r) => sum + r.score, 0) / records.length).toFixed(1);

  return (
    <View style={styles.header}>
      <View style={styles.headerStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{todayCount}</Text>
          <Text style={styles.statLabel}>今日训练</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{monthDays}</Text>
          <Text style={styles.statLabel}>本月打卡</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{avgScore}</Text>
          <Text style={styles.statLabel}>平均分</Text>
        </View>
      </View>
      <View style={styles.trendMini}>
        <Text style={styles.trendText}>📈 能力趋势上升</Text>
      </View>
    </View>
  );
}

function CameraView({ onRecord }: { onRecord: () => void }) {
  const [mode, setMode] = useState<'boulder' | 'route'>('boulder');

  return (
    <View style={styles.cameraContainer}>
      <View style={styles.cameraPreview}>
        <View style={styles.skeletonOverlay}>
          <View style={styles.skeletonLine} />
          <View style={styles.skeletonLine} />
          <View style={styles.skeletonLine} />
        </View>
        <View style={styles.aiOverlay}>
          <View style={styles.skeletonSkeleton}>
            <View style={[styles.joint, { top: 10, left: 60 }]} />
            <View style={[styles.joint, { top: 30, left: 50 }]} />
            <View style={[styles.joint, { top: 30, left: 70 }]} />
            <View style={[styles.joint, { top: 55, left: 45 }]} />
            <View style={[styles.joint, { top: 55, left: 75 }]} />
            <View style={[styles.joint, { top: 80, left: 40 }]} />
            <View style={[styles.joint, { top: 80, left: 80 }]} />
            <View style={[styles.joint, { top: 110, left: 50 }]} />
            <View style={[styles.joint, { top: 110, left: 70 }]} />
          </View>
        </View>
        <View style={styles.modeToggle}>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'boulder' && styles.modeBtnActive]}
            onPress={() => setMode('boulder')}
          >
            <Text style={[styles.modeBtnText, mode === 'boulder' && styles.modeBtnTextActive]}>
              抱石
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.modeBtn, mode === 'route' && styles.modeBtnActive]}
            onPress={() => setMode('route')}
          >
            <Text style={[styles.modeBtnText, mode === 'route' && styles.modeBtnTextActive]}>
              难度
            </Text>
          </TouchableOpacity>
        </View>
        {mode === 'route' && (
          <View style={styles.routeInput}>
            <Text style={styles.routeInputText}>线路编号: </Text>
            <View style={styles.routeInputBox}>
              <Text style={styles.routeInputPlaceholder}>输入编号</Text>
            </View>
          </View>
        )}
      </View>
      <TouchableOpacity style={styles.recordBtn} onPress={onRecord}>
        <View style={styles.recordBtnInner}>
          <View style={styles.recordBtnCenter} />
        </View>
      </TouchableOpacity>
      <Text style={styles.recordHint}>长按录制，自动保存</Text>
    </View>
  );
}

function ReportCard({ report }: { report: typeof analysisReport }) {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.reportCard}>
      <View style={styles.reportHeader}>
        <Text style={styles.reportTitle}>综合评分</Text>
        <Text style={styles.reportScore}>{report.overallScore}</Text>
      </View>
      <View style={styles.radarContainer}>
        {report.dimensions.map((dim, idx) => {
          const maxScore = 10;
          const radius = 60;
          const angle = (idx * 60 - 90) * (Math.PI / 180);
          const length = (dim.score / maxScore) * radius;
          const x = 80 + Math.cos(angle) * length;
          const y = 80 + Math.sin(angle) * length;
          const isWeak = dim.score < 7;

          return (
            <View key={dim.name} style={[styles.radarPoint, { left: x - 6, top: y - 6 }]}>
              <View style={[styles.radarDot, isWeak && styles.radarDotWeak]} />
            </View>
          );
        })}
        <View style={styles.radarCircle} />
        <View style={[styles.radarCircle, styles.radarCircle2]} />
        <View style={[styles.radarCircle, styles.radarCircle3]} />
        {report.dimensions.map((dim, idx) => {
          const angle = (idx * 60 - 90) * (Math.PI / 180);
          const labelRadius = 75;
          const x = 80 + Math.cos(angle) * labelRadius;
          const y = 80 + Math.sin(angle) * labelRadius;
          return (
            <Text
              key={dim.name}
              style={[
                styles.radarLabel,
                {
                  left: x - 25,
                  top: y - 8,
                },
              ]}
            >
              {dim.name}
            </Text>
          );
        })}
      </View>
      <View style={styles.actionTags}>
        {report.actionTags.map((tag, idx) => (
          <View
            key={idx}
            style={[
              styles.actionTag,
              tag.severity === 'warning' ? styles.actionTagWarning : styles.actionTagInfo,
            ]}
          >
            <Text style={styles.actionTagText}>{tag.tag}</Text>
            <Text style={styles.actionTagTime}>{tag.timestamp}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity
        style={styles.viewReportBtn}
        onPress={() => navigation.navigate('AnalysisReport')}
      >
        <Text style={styles.viewReportBtnText}>查看完整报告 →</Text>
      </TouchableOpacity>
    </View>
  );
}

function CalendarView({ records }: { records: TrainingRecord[] }) {
  const markedDates = records.reduce((acc, record) => {
    const intensityColors = ['', '#E8F5E9', '#FFF3E0', '#FFEBEE'];
    acc[record.date] = {
      dotColor: '#E85D3F',
      marked: true,
      customStyles: {
        container: {
          backgroundColor: intensityColors[record.intensity],
        },
      },
    };
    return acc;
  }, {} as any);

  return (
    <View style={styles.calendarContainer}>
      <Calendar
        markedDates={markedDates}
        markingType="dot"
        theme={{
          backgroundColor: '#FFFFFF',
          calendarBackground: '#FFFFFF',
          textSectionTitleColor: '#666',
          selectedDayBackgroundColor: '#E85D3F',
          selectedDayTextColor: '#FFFFFF',
          todayTextColor: '#E85D3F',
          dayTextColor: '#333',
          textDisabledColor: '#DDD',
          arrowColor: '#E85D3F',
          monthTextColor: '#1A1A1A',
          textMonthFontWeight: '700',
          textDayFontSize: 14,
          textMonthFontSize: 16,
        }}
      />
    </View>
  );
}

function MicroCourseCard({ course }: { course: MicroCourse }) {
  return (
    <View style={styles.courseCard}>
      <Image source={{ uri: course.thumbnail }} style={styles.courseThumb} />
      <View style={styles.courseInfo}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        <View style={styles.courseMeta}>
          <Text style={styles.courseDuration}>⏱ {course.duration}</Text>
          <Text style={styles.courseDifficulty}>{course.difficulty}</Text>
        </View>
      </View>
    </View>
  );
}

export default function TrainingScreen() {
  const navigation = useNavigation<any>();
  const [showReport, setShowReport] = useState(true);

  const handleRecord = () => {
    // Simulate recording and showing report
    setShowReport(true);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>训练</Text>
        <Text style={styles.headerHint}>AI建议仅供参考</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TrainingHeader records={trainingRecords} />
        <CameraView onRecord={handleRecord} />
        {showReport && <ReportCard report={analysisReport} />}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>训练日记</Text>
          <CalendarView records={trainingRecords} />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>为你推荐</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {microCourses.map((course) => (
              <MicroCourseCard key={course.id} course={course} />
            ))}
          </ScrollView>
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  headerHint: {
    fontSize: 11,
    color: '#999',
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  header: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#E85D3F',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
  },
  trendMini: {
    alignItems: 'center',
  },
  trendText: {
    fontSize: 13,
    color: '#2E7D32',
    fontWeight: '600',
  },
  cameraContainer: {
    backgroundColor: '#1A1A1A',
    paddingVertical: 20,
    alignItems: 'center',
  },
  cameraPreview: {
    width: width - 40,
    height: (width - 40) * 0.75,
    backgroundColor: '#2A2A2A',
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  skeletonOverlay: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeletonLine: {
    width: '80%',
    height: 40,
    backgroundColor: '#3A3A3A',
    borderRadius: 8,
    marginVertical: 8,
  },
  aiOverlay: {
    position: 'absolute',
    inset: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skeletonSkeleton: {
    width: 120,
    height: 140,
    position: 'relative',
  },
  joint: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E85D3F',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  modeToggle: {
    position: 'absolute',
    top: 12,
    left: 12,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 8,
    overflow: 'hidden',
  },
  modeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  modeBtnActive: {
    backgroundColor: '#E85D3F',
  },
  modeBtnText: {
    fontSize: 12,
    color: '#FFF',
    fontWeight: '600',
  },
  modeBtnTextActive: {
    color: '#FFFFFF',
  },
  routeInput: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeInputText: {
    color: '#FFF',
    fontSize: 12,
  },
  routeInputBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
  },
  routeInputPlaceholder: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  recordBtn: {
    marginTop: 20,
  },
  recordBtnInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: '#E85D3F',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordBtnCenter: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#E85D3F',
  },
  recordHint: {
    color: '#999',
    fontSize: 12,
    marginTop: 8,
  },
  reportCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  reportTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  reportScore: {
    fontSize: 32,
    fontWeight: '700',
    color: '#E85D3F',
  },
  radarContainer: {
    width: 160,
    height: 160,
    alignSelf: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  radarCircle: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    top: 50,
    left: 50,
  },
  radarCircle2: {
    width: 100,
    height: 100,
    borderRadius: 50,
    top: 30,
    left: 30,
  },
  radarCircle3: {
    width: 140,
    height: 140,
    borderRadius: 70,
    top: 10,
    left: 10,
  },
  radarPoint: {
    position: 'absolute',
  },
  radarDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#FFF',
  },
  radarDotWeak: {
    backgroundColor: '#F44336',
  },
  radarLabel: {
    position: 'absolute',
    fontSize: 10,
    color: '#666',
    width: 50,
    textAlign: 'center',
  },
  actionTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  actionTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  actionTagWarning: {
    backgroundColor: '#FFF3E0',
  },
  actionTagInfo: {
    backgroundColor: '#E3F2FD',
  },
  actionTagText: {
    fontSize: 12,
    color: '#333',
    marginRight: 6,
  },
  actionTagTime: {
    fontSize: 10,
    color: '#999',
  },
  viewReportBtn: {
    alignItems: 'center',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  viewReportBtnText: {
    fontSize: 14,
    color: '#E85D3F',
    fontWeight: '600',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  courseCard: {
    width: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  courseThumb: {
    width: '100%',
    height: 90,
  },
  courseInfo: {
    padding: 10,
  },
  courseTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  courseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  courseDuration: {
    fontSize: 11,
    color: '#666',
  },
  courseDifficulty: {
    fontSize: 10,
    color: '#E85D3F',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
});
