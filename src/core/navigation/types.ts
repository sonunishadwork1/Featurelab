import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Greeting: undefined;
  MainTabs: NavigatorScreenParams<TabParamList>;
};

export type TabParamList = {
  Home: undefined;
  Notifications: undefined;
  Profile: undefined;
  Settings: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
