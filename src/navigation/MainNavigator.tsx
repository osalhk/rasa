import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { DetailsScreen } from '../features/recipes/screens/DetailsScreen';
import { HomeScreen } from '../features/recipes/screens/HomeScreen';
import { ProfileScreen } from '../features/settings/ProfileScreen';
import { useAppSelector } from '../store/hooks';
import { useTheme } from '../theme/useTheme';
import type { FavouritesStackParamList, HomeStackParamList, MainTabParamList } from './types';
import { useStackScreenOptions } from './useStackScreenOptions';

const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const FavouritesStack = createNativeStackNavigator<FavouritesStackParamList>();
const Tabs = createBottomTabNavigator<MainTabParamList>();

function HomeStackNavigator() {
  const screenOptions = useStackScreenOptions();
  const firstName = useAppSelector((state) => state.auth.user?.firstName);
  return (
    <HomeStack.Navigator screenOptions={screenOptions}>
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: firstName ? `Hi, ${firstName}` : 'Recipes' }}
      />
      <HomeStack.Screen name="Details" component={DetailsScreen} options={{ title: 'Recipe' }} />
    </HomeStack.Navigator>
  );
}

function FavouritesStackNavigator() {
  const screenOptions = useStackScreenOptions();
  return (
    <FavouritesStack.Navigator screenOptions={screenOptions}>
      <FavouritesStack.Screen name="Favourites" component={FavouritesScreen} />
      <FavouritesStack.Screen name="Details" component={DetailsScreen} options={{ title: 'Recipe' }} />
    </FavouritesStack.Navigator>
  );
}

const tabIcons: Record<keyof MainTabParamList, keyof typeof Feather.glyphMap> = {
  HomeTab: 'home',
  FavouritesTab: 'heart',
  ProfileTab: 'user',
};

export function MainNavigator() {
  const { colors } = useTheme();
  const stackOptions = useStackScreenOptions();

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarIcon: ({ color, size }) => <Feather name={tabIcons[route.name]} size={size} color={color} />,
      })}
    >
      <Tabs.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Home' }} />
      <Tabs.Screen
        name="FavouritesTab"
        component={FavouritesStackNavigator}
        options={{ title: 'Favourites' }}
      />
      <Tabs.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerShown: true,
          headerStyle: stackOptions.headerStyle,
          headerTintColor: stackOptions.headerTintColor,
        }}
      />
    </Tabs.Navigator>
  );
}
