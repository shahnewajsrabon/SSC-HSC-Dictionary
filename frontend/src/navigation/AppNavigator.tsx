import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Theme } from '../theme/theme';

// Screens
import { HomeScreen } from '../features/home/screens/HomeScreen';
import { LevelScreen } from '../features/learn/screens/LevelScreen';
import { SubjectScreen } from '../features/learn/screens/SubjectScreen';
import { ChapterScreen } from '../features/learn/screens/ChapterScreen';
import { WordListScreen } from '../features/learn/screens/WordListScreen';
import { PracticeScreen } from '../features/practice/screens/PracticeScreen';
import { DailyQuizScreen } from '../features/quiz/screens/DailyQuizScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const LearnStack = () => (
  <Stack.Navigator 
    screenOptions={{ 
      headerShown: false,
      animation: 'slide_from_right'
    }}
  >
    <Stack.Screen name="Levels" component={LevelScreen} />
    <Stack.Screen name="Subjects" component={SubjectScreen} />
    <Stack.Screen name="Chapters" component={ChapterScreen} />
    <Stack.Screen name="WordList" component={WordListScreen} />
  </Stack.Navigator>
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: {
        backgroundColor: Theme.colors.background[0],
        borderTopWidth: 0,
        elevation: 0,
        height: 60,
        paddingBottom: 10
      },
      tabBarActiveTintColor: Theme.colors.primary,
      tabBarInactiveTintColor: Theme.colors.text.muted,
    }}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Learn" component={LearnStack} />
    <Tab.Screen name="Practice" component={PracticeScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export const AppNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Main" component={MainTabs} />
    <Stack.Screen name="DailyQuiz" component={DailyQuizScreen} />
  </Stack.Navigator>
);
