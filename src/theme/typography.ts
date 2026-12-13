import { Platform } from "react-native";
import { moderateScale } from "../utils/scale";


export const fontFamily = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  bold: 'Poppins-Bold',
  mono: Platform.select({ ios: 'Menlo', default: 'monospace' }) as string,
};

export const fontSize = {
  xxs: moderateScale(11),
  xs: moderateScale(12),
  sm: moderateScale(14),
  md: moderateScale(16),
  lg: moderateScale(20),
  xl: moderateScale(24),
  xxl: moderateScale(32),
  display: moderateScale(48), // big step count number
};