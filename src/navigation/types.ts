import { NavigatorScreenParams } from "@react-navigation/native";

export type TabParamList = {
  Today: undefined;
  Progress: undefined;
  Reward: undefined;
}

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  Profile: undefined;
}