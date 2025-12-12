import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import NewsScreen from '../screens/NewsScreen';
import ElectionsScreen from '../screens/ElectionsScreen';
import EventsScreen from '../screens/EventsScreen';
import ProfileScreen from '../screens/ProfileScreen';

// Constants
import { COLORS, SHADOWS, SPACING, FONTS } from '../constants';

const Tab = createBottomTabNavigator();

const getTabBarIcon = (routeName: string, focused: boolean, color: string, size: number) => {
  let iconName: keyof typeof Ionicons.glyphMap;

  switch (routeName) {
    case 'Home':
      iconName = focused ? 'home' : 'home-outline';
      break;
    case 'News':
      iconName = focused ? 'newspaper' : 'newspaper-outline';
      break;
    case 'Elections':
      iconName = focused ? 'bar-chart' : 'bar-chart-outline';
      break;
    case 'Events':
      iconName = focused ? 'calendar' : 'calendar-outline';
      break;
    case 'Profile':
      iconName = focused ? 'person' : 'person-outline';
      break;
    default:
      iconName = 'home-outline';
  }

  return <Ionicons name={iconName} size={size} color={color} />;
};

export default function AppNavigation() {
  return (
    <SafeAreaProvider style={{ backgroundColor: COLORS.primary }}>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => 
              getTabBarIcon(route.name, focused, color, size),
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textLight,
            tabBarStyle: {
              backgroundColor: COLORS.surfaceElevated,
              borderTopColor: 'transparent',
              borderTopWidth: 0,
              paddingTop: SPACING.sm,
              paddingBottom: SPACING.sm + 4,
              height: 90,
              ...SHADOWS.navigation,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              position: 'absolute',
            },
            tabBarLabelStyle: {
              fontSize: FONTS.sizes.xs,
              fontWeight: FONTS.weights.semibold,
              marginTop: 6,
              letterSpacing: 0.2,
            },
            tabBarIconStyle: {
              marginTop: 4,
            },
            headerStyle: {
              backgroundColor: COLORS.primary,
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
            },
            headerTintColor: COLORS.surface,
            headerTitleStyle: {
              fontWeight: FONTS.weights.bold,
              fontSize: FONTS.sizes.xl,
              letterSpacing: 0.3,
            },
          })}
        >
          <Tab.Screen 
            name="Home" 
            component={HomeScreen}
            options={{
              title: 'APC Connect',
              headerTitle: 'APC PartyConnect',
            }}
          />
          <Tab.Screen 
            name="News" 
            component={NewsScreen}
            options={{
              title: 'News',
              headerTitle: 'Party News',
            }}
          />
          <Tab.Screen 
            name="Elections" 
            component={ElectionsScreen}
            options={{
              title: 'Elections',
              headerTitle: 'Live Elections',
            }}
          />
          <Tab.Screen 
            name="Events" 
            component={EventsScreen}
            options={{
              title: 'Events',
              headerTitle: 'Meetings & Events',
            }}
          />
          <Tab.Screen 
            name="Profile" 
            component={ProfileScreen}
            options={{
              title: 'Profile',
              headerTitle: 'My Profile',
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}