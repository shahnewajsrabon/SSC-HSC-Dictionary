import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { AppNavigator } from './src/navigation/AppNavigator';
import { initDatabase, DbService } from './src/services/db.service';
import { Theme } from './src/theme/theme';

export default function App() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const setup = async () => {
      try {
        await initDatabase();
        
        // Seed initial vocabulary
        await DbService.seedData([
          { 
            word: 'Momentum', category: 'HSC', subject: 'Physics', chapter: 'Dynamics', 
            synonyms: 'Impetus, Drive', difficulty: 'Medium',
            contextual_sentence: 'Linear momentum is the product of mass and velocity.'
          },
          { 
             word: 'Pioneer', category: 'SSC', subject: 'English', chapter: 'Good Citizens', 
             synonyms: 'Trailblazer', difficulty: 'Medium',
             contextual_sentence: 'Begum Rokeya was a pioneer in female education.'
           }
        ]);
        
        setIsReady(true);
      } catch (error) {
        console.error('[System Initialization Error]:', error);
        setIsReady(true); // Fallback to show app even if DB fails initially
      }
    };
    setup();
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
