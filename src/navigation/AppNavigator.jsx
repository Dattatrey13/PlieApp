import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet, View, ActivityIndicator } from 'react-native';

import LoginScreen from '../screens/LoginScreen';
import EventListScreen from '../screens/EventListScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../utils/colors';
import tokenStorage from '../utils/tokenStorage';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs({ route: parentRoute }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inactive,
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarIcon: ({ color, focused }) => {
          let iconText = '🔍';

          if (route.name === 'Search') {
            iconText = '🔍';
          } else if (route.name === 'Events') {
            iconText = '📅';
          } else if (route.name === 'Favourites') {
            iconText = '❤️';
          } else if (route.name === 'Profile') {
            iconText = '👤';
          }

          return (
            <Text style={[
              styles.tabIcon,
              { color: focused ? colors.primary : colors.inactive }
            ]}>
              {iconText}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen 
        name="Search" 
        component={EventListScreen}
        initialParams={parentRoute?.params}
        options={{ tabBarLabel: 'Search' }}
      />
      <Tab.Screen 
        name="Events" 
        component={EventListScreen}
        initialParams={parentRoute?.params}
        options={{ tabBarLabel: 'Events' }}
      />
      <Tab.Screen 
        name="Favourites" 
        component={FavoritesScreen}
        options={{ tabBarLabel: 'Favourites' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialToken, setInitialToken] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await tokenStorage.getToken();
        setInitialToken(token);
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 10, color: colors.text }}>Loading...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName={initialToken ? 'MainTabs' : 'Login'}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainTabs">
          {(props) => <MainTabs {...props} route={{ ...props.route, params: { token: initialToken || props.route?.params?.token } }} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    fontSize: 24,
  },
});
