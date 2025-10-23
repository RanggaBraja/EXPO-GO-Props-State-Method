import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TugasScreen from './screens/TugasScreen';
import AboutScreen from './screens/AboutScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Tugas') {
              iconName = 'ios-list';
            } else if (route.name === 'Tentang') {
              iconName = 'information-circle';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Tugas" component={TugasScreen} />
        <Tab.Screen name="Tentang" component={AboutScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
