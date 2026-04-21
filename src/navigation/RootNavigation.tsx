import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { SplashScreen } from '../screens/SplashScreen'
import WelcomeScreen from '../screens/WelcomeScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import ExploreScreen from '../screens/ExploreScreen';
import CreatedScreen from '../screens/CreatedScreen';
import ProjectWizardScreen from '../screens/ProjectWizardScreen';
import SlideEditorScreen from '../screens/SlideEditorScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors as COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

type RootNavigatorProps = {
  userToken: string | null;
};

const AuthStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      animation: 'none',  // Use this to disable animations if needed
    }}
  >
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen name="Welcome" component={WelcomeScreen} />
    <Stack.Screen name="SignIn" component={SignInScreen} />
    <Stack.Screen name="SignUp" component={SignUpScreen} />
  </Stack.Navigator>
);


const ExploreStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="ExploreTab" component={ExploreScreen} />
    <Stack.Screen name="ProjectWizard" component={ProjectWizardScreen} />
    <Stack.Screen name="SlideEditor" component={SlideEditorScreen} />
  </Stack.Navigator>
);

const CreatedStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="CreatedTab" component={CreatedScreen} />
    <Stack.Screen name="SlideEditor" component={SlideEditorScreen} />
    <Stack.Screen name="ProjectWizard" component={ProjectWizardScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="ProfileTab" component={ProfileScreen} />
  </Stack.Navigator>
);

const AppTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ focused, color }) => {
        let iconName: keyof typeof Ionicons.glyphMap;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Explore') {
          iconName = focused ? 'search' : 'search-outline';
        } else if (route.name === 'Created') {
          iconName = focused ? 'heart' : 'heart-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        } else {
          iconName = 'home-outline';
        }

        return <Ionicons name={iconName} size={24} color={color} />;
      },
      tabBarActiveTintColor: COLORS.purple,
      tabBarInactiveTintColor: COLORS.textLight,
      tabBarStyle: {
        backgroundColor: COLORS.white,
        borderTopColor: COLORS.border,
        borderTopWidth: 1,
        paddingBottom: 5,
      },
    })}
  >
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="home" color={color} size={size} />
        ),
      }}
    />
    <Tab.Screen
      name="Explore"
      component={ExploreStack}
      options={{ tabBarLabel: 'Explore' }}
    />
    <Tab.Screen
      name="Created"
      component={CreatedStack}
      options={{ tabBarLabel: 'Created' }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileStack}
      options={{ tabBarLabel: 'Profile' }}
    />
  </Tab.Navigator>
);

export const RootNavigator: React.FC<RootNavigatorProps> = ({ userToken }) => (
  <NavigationContainer>
    {userToken ? <AppTabs /> : <AuthStack />}
  </NavigationContainer>
);
