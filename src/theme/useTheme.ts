import { useColorScheme } from "react-native"
import { useAppSelector } from "../hooks/CustomReduxHook"
import { darkTheme, lightTheme } from ".";

export const useTheme = () => {
  const mode = useAppSelector(s => s.settings.themeMode);
  const system  = useColorScheme();
  const isDark = mode === 'system'
  ? system === 'dark'
  : mode === 'dark';

  const theme = isDark ? darkTheme : lightTheme;

  return { ...theme, isDark};
}