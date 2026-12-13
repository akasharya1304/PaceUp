import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../theme/useTheme';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from './types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CircleUser } from 'lucide-react-native';

export default function HeaderAvatar() {
  const t = useTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Pressable
      onPress={() => navigation.navigate('Profile')}
      style={[
        styles.btn,
        { backgroundColor: t.colors.card, marginRight: t.spacing.md },
      ]}
      accessibilityRole="button"
      accessibilityLabel="Profile"
    >
      <CircleUser size={20} color={t.colors.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
