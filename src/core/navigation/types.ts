import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Greeting: undefined;
  MainTabs: NavigatorScreenParams<TabParamList>;
  Authnav: NavigatorScreenParams<AuthNav>;
};

export type TabParamList = {
  Home: undefined;
  Notifications: undefined;
  Profile: undefined;
  Settings: undefined;
};
export type AuthNav = {
  Intro: undefined;
  Signup: undefined;
  Login: undefined;
  ForgotPassword: undefined;
};
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
