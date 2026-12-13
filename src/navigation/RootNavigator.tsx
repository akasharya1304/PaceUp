import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import { useTheme } from "../theme/useTheme";
import MainTabs from "./MainTabs";
import ProfileScreen from "../screen/ProfileScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
 const t = useTheme();

 return (
  <Stack.Navigator>
    <Stack.Screen
      name="MainTabs"
      component={MainTabs}
      options={{ headerShown: false, }}
    />
    <Stack.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        title: "Profile",
        headerStyle: { backgroundColor: t.colors.background },
        headerTitleStyle: { fontFamily: t.fontFamily.bold, color: t.colors.primary},
        headerTintColor: t.colors.primary,
        headerShadowVisible: false,
        animation: 'slide_from_right',
      }}
      />
  </Stack.Navigator>
 )
}