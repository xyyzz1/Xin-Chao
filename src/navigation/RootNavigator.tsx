import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import HomeScreen from '../screens/HomeScreen';
import CalendarScreen from '../screens/CalendarScreen';
import CollectionsScreen from '../screens/CollectionsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import LoginScreen from '../screens/LoginScreen';
import DayDetailScreen from '../screens/DayDetailScreen';
import { AppContextProvider, useAppContext } from '../context/AppContext';

export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
  DayDetail: { date: string };
};

export type MainTabParamList = {
  Home: undefined;
  Calendar: undefined;
  Collections: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: '首页' }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ title: '创建' }} />
      <Tab.Screen name="Collections" component={CollectionsScreen} options={{ title: '待办' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: '设置' }} />
    </Tab.Navigator>
  );
}

function RootNavigatorInner() {
  const { userSettings, isHydrated } = useAppContext();
  const isLoggedIn = userSettings.isLoggedIn;

  if (!isHydrated) {
    // 简单加载状态，后续可按 UI.md 规范美化
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="DayDetail" component={DayDetailScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function RootNavigator() {
  return (
    <PaperProvider>
      <AppContextProvider>
        <RootNavigatorInner />
      </AppContextProvider>
    </PaperProvider>
  );
}

