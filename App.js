import './global.css';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import WorkoutScreen from './src/screens/WorkoutScreen';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <View className="flex-1 bg-background">
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#1E1E1E',
            },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
            contentStyle: {
              backgroundColor: '#121212',
            }
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Gym Tracker', headerShown: false }} 
          />
          <Stack.Screen 
            name="Workout" 
            component={WorkoutScreen} 
            options={({ route }) => ({ title: route.params.exercise.name })} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}

export default App;
