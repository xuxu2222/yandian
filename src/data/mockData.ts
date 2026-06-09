// 岩点 App - Mock Data

export interface Gym {
  id: string;
  name: string;
  address: string;
  distance: string;
  crowdLevel: 'free' | 'moderate' | 'crowded';
  waitTime: string;
  newRoutesCount: number;
  newRoutesDifficulty: string;
  newRoutesPreview: string[];
  coordinates: { latitude: number; longitude: number };
  rating: number;
  tags: string[];
  image: string;
  crowdHistory: number[];
  facilities: string[];
  routes: Route[];
  partnerPosts: PartnerPost[];
}

export interface Route {
  id: string;
  color: string;
  difficulty: string;
  grade: string;
  setter: string;
  style: string;
  completed: boolean;
  betaCount: number;
}

export interface PartnerPost {
  id: string;
  userName: string;
  userLevel: string;
  type: '保护搭档' | '一起磕线' | '野攀搭子';
  timeSlot: string;
  message: string;
  joined: number;
  maxMembers: number;
}

export interface NewRouteFeed {
  id: string;
  gymId: string;
  gymName: string;
  gymAvatar: string;
  updateTime: string;
  routeCount: number;
  difficultyRange: string;
  previewImages: string[];
  difficultyDistribution: { grade: string; count: number }[];
  setterStyle: string[];
  upcomingReset: string | null;
}

export interface TrainingRecord {
  id: string;
  date: string;
  duration: number;
  score: number;
  tags: string[];
  videoUri: string;
  intensity: number; // 1-3
}

export interface MicroCourse {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  category: string;
  difficulty: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earned: boolean;
  earnedDate?: string;
}

export interface UserProfile {
  name: string;
  level: string;
  avatar: string;
  totalSessions: number;
  monthlyStreak: number;
  favoriteGym: string;
  highestGrade: string;
  shoes: { brand: string; model: string; usageDays: number };
}

export interface Message {
  id: string;
  type: 'system' | 'partner';
  title: string;
  content: string;
  time: string;
  unread: boolean;
}

// Mock Gyms Data
export const gyms: Gym[] = [
  {
    id: '1',
    name: '岩时攀岩馆',
    address: '朝阳区建国路88号',
    distance: '1.2km',
    crowdLevel: 'moderate',
    waitTime: '预计排队5分钟',
    newRoutesCount: 6,
    newRoutesDifficulty: 'V3-V6',
    newRoutesPreview: ['https://picsum.photos/200/300?random=1', 'https://picsum.photos/200/300?random=2', 'https://picsum.photos/200/300?random=3'],
    coordinates: { latitude: 39.9042, longitude: 116.4074 },
    rating: 4.8,
    tags: ['抱石', '难度', '训练区'],
    image: 'https://picsum.photos/400/300?random=10',
    crowdHistory: [20, 35, 55, 70, 85, 60, 40, 30, 45, 65, 80, 50],
    facilities: ['存包柜', '淋浴', '装备租赁', '指力板', 'Campus板', '拉伸区'],
    routes: [
      { id: 'r1', color: '#FF6B6B', difficulty: 'V2', grade: 'V2', setter: '老王', style: '平衡脚法', completed: true, betaCount: 12 },
      { id: 'r2', color: '#4ECDC4', difficulty: 'V4', grade: 'V4', setter: '小李', style: '动态协调', completed: false, betaCount: 8 },
      { id: 'r3', color: '#45B7D1', difficulty: 'V5', grade: 'V5', setter: '阿杰', style: '指力线', completed: false, betaCount: 5 },
      { id: 'r4', color: '#96CEB4', difficulty: 'V3', grade: 'V3', setter: '老王', style: '挂脚技巧', completed: true, betaCount: 15 },
      { id: 'r5', color: '#FFEAA7', difficulty: 'V6', grade: 'V6', setter: '小李', style: '动态协调', completed: false, betaCount: 3 },
    ],
    partnerPosts: [
      { id: 'p1', userName: '攀岩小明', userLevel: 'V4-V5', type: '一起磕线', timeSlot: '今晚 19:00-21:00', message: '想磕那条V4蓝色线，求搭档', joined: 1, maxMembers: 3 },
      { id: 'p2', userName: '岩壁精灵', userLevel: 'V3-V4', type: '保护搭档', timeSlot: '今晚 20:00-22:00', message: '难度区需要保护', joined: 0, maxMembers: 2 },
    ],
  },
  {
    id: '2',
    name: '香蕉攀岩',
    address: '海淀区中关村大街1号',
    distance: '3.5km',
    crowdLevel: 'crowded',
    waitTime: '预计排队15分钟',
    newRoutesCount: 8,
    newRoutesDifficulty: 'V2-V7',
    newRoutesPreview: ['https://picsum.photos/200/300?random=4', 'https://picsum.photos/200/300?random=5', 'https://picsum.photos/200/300?random=6'],
    coordinates: { latitude: 39.9833, longitude: 116.3161 },
    rating: 4.6,
    tags: ['抱石', '儿童区'],
    image: 'https://picsum.photos/400/300?random=11',
    crowdHistory: [30, 50, 75, 90, 95, 85, 70, 55, 60, 80, 90, 65],
    facilities: ['存包柜', '淋浴', '装备租赁', '训练区'],
    routes: [
      { id: 'r6', color: '#DDA0DD', difficulty: 'V3', grade: 'V3', setter: '张三', style: '平衡脚法', completed: false, betaCount: 10 },
      { id: 'r7', color: '#98D8C8', difficulty: 'V5', grade: 'V5', setter: '李四', style: '动态协调', completed: false, betaCount: 6 },
    ],
    partnerPosts: [
      { id: 'p3', userName: '野攀达人', userLevel: 'V5-V6', type: '野攀搭子', timeSlot: '周六全天', message: '白河野攀，有车可带3人', joined: 2, maxMembers: 4 },
    ],
  },
  {
    id: '3',
    name: '岩邦攀岩',
    address: '东城区东直门外大街',
    distance: '5.1km',
    crowdLevel: 'free',
    waitTime: '无需排队',
    newRoutesCount: 4,
    newRoutesDifficulty: 'V1-V4',
    newRoutesPreview: ['https://picsum.photos/200/300?random=7', 'https://picsum.photos/200/300?random=8', 'https://picsum.photos/200/300?random=9'],
    coordinates: { latitude: 39.9405, longitude: 116.4353 },
    rating: 4.5,
    tags: ['抱石', '新手友好'],
    image: 'https://picsum.photos/400/300?random=12',
    crowdHistory: [10, 20, 30, 40, 50, 35, 25, 20, 30, 45, 40, 25],
    facilities: ['存包柜', '装备租赁', '休息区'],
    routes: [
      { id: 'r8', color: '#F7DC6F', difficulty: 'V2', grade: 'V2', setter: '王五', style: '基础技巧', completed: true, betaCount: 20 },
      { id: 'r9', color: '#BB8FCE', difficulty: 'V4', grade: 'V4', setter: '赵六', style: '挂脚技巧', completed: false, betaCount: 7 },
    ],
    partnerPosts: [],
  },
];

// New Routes Feed
export const newRoutesFeed: NewRouteFeed[] = [
  {
    id: 'f1',
    gymId: '1',
    gymName: '岩时攀岩馆',
    gymAvatar: 'https://picsum.photos/100/100?random=20',
    updateTime: '2小时前',
    routeCount: 6,
    difficultyRange: 'V3-V6',
    previewImages: ['https://picsum.photos/200/300?random=1', 'https://picsum.photos/200/300?random=2', 'https://picsum.photos/200/300?random=3'],
    difficultyDistribution: [
      { grade: 'V3', count: 2 },
      { grade: 'V4', count: 2 },
      { grade: 'V5', count: 1 },
      { grade: 'V6', count: 1 },
    ],
    setterStyle: ['动态协调', '平衡脚法'],
    upcomingReset: '计划周四晚更换攀石区',
  },
  {
    id: 'f2',
    gymId: '2',
    gymName: '香蕉攀岩',
    gymAvatar: 'https://picsum.photos/100/100?random=21',
    updateTime: '5小时前',
    routeCount: 8,
    difficultyRange: 'V2-V7',
    previewImages: ['https://picsum.photos/200/300?random=4', 'https://picsum.photos/200/300?random=5', 'https://picsum.photos/200/300?random=6'],
    difficultyDistribution: [
      { grade: 'V2', count: 2 },
      { grade: 'V3', count: 2 },
      { grade: 'V4', count: 2 },
      { grade: 'V5', count: 1 },
      { grade: 'V6', count: 0 },
      { grade: 'V7', count: 1 },
    ],
    setterStyle: ['指力线', '动态协调'],
    upcomingReset: null,
  },
];

// Training Records
export const trainingRecords: TrainingRecord[] = [
  { id: 't1', date: '2026-06-08', duration: 45, score: 7.2, tags: ['膝外翻锁死', '发力时含胸'], videoUri: '', intensity: 2 },
  { id: 't2', date: '2026-06-06', duration: 60, score: 8.1, tags: ['流畅', '重心控制良好'], videoUri: '', intensity: 3 },
  { id: 't3', date: '2026-06-04', duration: 30, score: 6.5, tags: ['左侧挂脚未用', '砰脚点过早'], videoUri: '', intensity: 1 },
  { id: 't4', date: '2026-06-02', duration: 50, score: 7.8, tags: ['动态出手时机好'], videoUri: '', intensity: 2 },
  { id: 't5', date: '2026-05-30', duration: 40, score: 7.0, tags: ['核心收紧不足'], videoUri: '', intensity: 2 },
  { id: 't6', date: '2026-05-28', duration: 55, score: 8.5, tags: ['动作流畅', '读线准确'], videoUri: '', intensity: 3 },
];

// Micro Courses
export const microCourses: MicroCourse[] = [
  { id: 'c1', title: '挂脚稳定性训练', duration: '8分钟', thumbnail: 'https://picsum.photos/300/200?random=30', category: '脚法', difficulty: '初级' },
  { id: 'c2', title: '动态出手时机练习', duration: '10分钟', thumbnail: 'https://picsum.photos/300/200?random=31', category: '动态', difficulty: '中级' },
  { id: 'c3', title: '核心张力保持', duration: '6分钟', thumbnail: 'https://picsum.photos/300/200?random=32', category: '力量', difficulty: '初级' },
  { id: 'c4', title: '读线思路解析', duration: '12分钟', thumbnail: 'https://picsum.photos/300/200?random=33', category: '读线', difficulty: '高级' },
];

// Badges
export const badges: Badge[] = [
  { id: 'b1', name: '挂脚大师', icon: '🦶', description: '完成挂脚技巧微课', earned: true, earnedDate: '2026-05-15' },
  { id: 'b2', name: '动态先锋', icon: '⚡', description: '完成10次动态动作', earned: true, earnedDate: '2026-05-20' },
  { id: 'b3', name: '耐力之王', icon: '💪', description: '单次训练超过90分钟', earned: false },
  { id: 'b4', name: '完攀达人', icon: '🏆', description: '完攀V5及以上线路', earned: true, earnedDate: '2026-06-01' },
  { id: 'b5', name: '约伴高手', icon: '🤝', description: '成功组队10次', earned: false },
  { id: 'b6', name: '打卡狂人', icon: '📅', description: '连续打卡30天', earned: false },
];

// User Profile
export const userProfile: UserProfile = {
  name: '攀岩爱好者',
  level: 'V4-V5',
  avatar: 'https://picsum.photos/200/200?random=40',
  totalSessions: 86,
  monthlyStreak: 12,
  favoriteGym: '岩时攀岩馆',
  highestGrade: 'V5',
  shoes: { brand: 'La Sportiva', model: 'Solution', usageDays: 180 },
};

// Messages
export const messages: Message[] = [
  { id: 'm1', type: 'system', title: '新线提醒', content: '岩时攀岩馆刚刚更新了6条新线，难度V3-V6', time: '10分钟前', unread: true },
  { id: 'm2', type: 'partner', title: '攀岩小明', content: '今晚19:00岩时见！', time: '1小时前', unread: true },
  { id: 'm3', type: 'system', title: '训练报告', content: '您上周训练3次，总时长155分钟，继续加油！', time: '昨天', unread: false },
  { id: 'm4', type: 'partner', title: '岩壁精灵', content: '那条V4线我找到beta了，下次教你', time: '2天前', unread: false },
];

// Analysis Report Mock
export const analysisReport = {
  overallScore: 7.2,
  fluidity: 7.2,
  dimensions: [
    { name: '力量控制', score: 6.5 },
    { name: '身体张力', score: 7.0 },
    { name: '读线能力', score: 8.0 },
    { name: '动态协调', score: 6.0 },
    { name: '脚法技巧', score: 7.5 },
    { name: '核心稳定', score: 7.0 },
  ],
  actionTags: [
    { tag: '膝外翻锁死', timestamp: '00:12', severity: 'warning' },
    { tag: '发力时含胸', timestamp: '00:28', severity: 'warning' },
    { tag: '左侧挂脚未用', timestamp: '00:45', severity: 'info' },
    { tag: '砰脚点过早', timestamp: '01:03', severity: 'warning' },
  ],
  recommendations: [
    { courseId: 'c1', reason: '检测到挂脚使用率偏低' },
    { courseId: 'c2', reason: '动态出手时机需加强' },
    { courseId: 'c3', reason: '核心张力在发力时不足' },
  ],
};
