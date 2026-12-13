import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TabParamList } from './types';
import { useTheme } from '../theme/useTheme';
import HeaderAvatar from './HeaderAvatar';
import TodayScreen from '../screen/TodayScreen';
import {
  ChartNoAxesColumn,
  Footprints,
  LucideIcon,
  Trophy,
} from 'lucide-react-native';
import ProgressScreen from '../screen/ProgressScreen';
import RewardScreen from '../screen/RewardScreen';

const Tab = createBottomTabNavigator<TabParamList>();

const TAB_ICONS: Record<keyof TabParamList, { icon: LucideIcon }> = {
  Today: { icon: Footprints },
  Progress: { icon: ChartNoAxesColumn },
  Reward: { icon: Trophy },
};

export default function MainTabs() {
  const t = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerRight: () => <HeaderAvatar />,
        headerStyle: { backgroundColor: t.colors.background },
        headerTitleStyle: {
          fontFamily: t.fontFamily.bold,
          color: t.colors.primary,
        },
        headerShadowVisible: false,
        tabBarActiveTintColor: t.colors.primary,
        tabBarInactiveTintColor: t.colors.textMuted,
        tabBarstyle: {
          backgroundColor: t.colors.background,
          borderTopColor: t.colors.border,
        },
        tabBarLabelStyle: {
          fontFamily: t.fontFamily.medium,
          fontSize: t.fontSize.xs,
        },
        tabBarIcon: ({ focused, color, size }) => {
          const IconComponent = TAB_ICONS[route.name].icon;
          return (
            <IconComponent
              size={size}
              color={focused ? t.colors.primary : color}
              strokeWidth={focused ? 2 : 1.75}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Today"
        component={TodayScreen}
        options={{ title: "Today's Steps" }}
      />
      <Tab.Screen
        name="Progress"
        component={ProgressScreen}
        options={{ title: 'Progress' }}
      />
      <Tab.Screen
        name="Reward"
        component={RewardScreen}
        options={{ title: 'Rewards' }}
      />
    </Tab.Navigator>
  );
}
