import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/** Params for any stack that can show a recipe's details. Only the id is passed. */
export type DetailsParams = { recipeId: number };

export type AuthStackParamList = {
  Login: { registeredName?: string } | undefined;
  Register: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  Details: DetailsParams;
};

export type FavouritesStackParamList = {
  Favourites: undefined;
  Details: DetailsParams;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  ProfileTab: undefined;
};

export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export type HomeScreenProps = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, 'Home'>,
  BottomTabScreenProps<MainTabParamList>
>;

export type FavouritesScreenProps = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, 'Favourites'>,
  BottomTabScreenProps<MainTabParamList>
>;

/** Details is registered in both the Home and Favourites stacks. */
export type DetailsScreenProps =
  | NativeStackScreenProps<HomeStackParamList, 'Details'>
  | NativeStackScreenProps<FavouritesStackParamList, 'Details'>;

export type ProfileScreenProps = BottomTabScreenProps<MainTabParamList, 'ProfileTab'>;
