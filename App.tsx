import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Screens
import DiscoverScreen from './src/screens/DiscoverScreen';
import TrainingScreen from './src/screens/TrainingScreen';
import MessagesScreen from './src/screens/MessagesScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import GymDetailScreen from './src/screens/GymDetailScreen';
import PartnerPostScreen from './src/screens/PartnerPostScreen';
import AnalysisReportScreen from './src/screens/AnalysisReportScreen';

// Mock data provider
import { GymsProvider } from './src/context/GymsContext';

// Icons (using simple text-based icons for now)
import { Text, View, StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function DiscoverStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DiscoverMain" component={DiscoverScreen} />
      <Stack.Screen name="GymDetail" component={GymDetailScreen} />
      <Stack.Screen name="PartnerPost" component={PartnerPostScreen} />
    </Stack.Navigator>
  );
}

function TrainingStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="TrainingMain" component={TrainingScreen} />
      <Stack.Screen name="AnalysisReport" component={AnalysisReportScreen} />
    </Stack.Navigator>
  );
}

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  const icons: Record<string, string> = {
    发现: '◆',
    训练: '▲',
    消息: '◈',
    我的: '●',
  };
  return (
    <View style={[styles.tabIconContainer, focused && styles.tabIconActive]}>
      <Text style={[styles.tabIconText, focused && styles.tabIconTextActive]}>
        {icons[label] || '◆'}
      </Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <GymsProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarIcon: ({ focused }) => (
                <TabIcon label={route.name} focused={focused} />
              ),
              tabBarLabel: ({ focused }) => (
                <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
                  {route.name}
                </Text>
              ),
              tabBarStyle: styles.tabBar,
            })}
          >
            <Tab.Screen name="发现" component={DiscoverStack} />
            <Tab.Screen name="训练" component={TrainingStack} />
            <Tab.Screen name="消息" component={MessagesScreen} />
            <Tab.Screen name="我的" component={ProfileScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </GymsProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  tabIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconActive: {
    backgroundColor: '#E85D3F20',
  },
  tabIconText: {
    fontSize: 16,
    color: '#999999',
  },
  tabIconTextActive: {
    color: '#E85D3F',
  },
  tabLabel: {
    fontSize: 11,
    color: '#999999',
    marginTop: 2,
  },
  tabLabelActive: {
    color: '#E85D3F',
    fontWeight: '600',
  },
});
