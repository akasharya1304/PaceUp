import { darkColors, lightColors } from "./colors";
import { radius, spacing } from "./spacing";
import { fontFamily, fontSize } from "./typography";

export const lightTheme = {
  colors: lightColors,
  fontFamily, 
  fontSize,
  spacing,
  radius
}

export const darkTheme = {...lightTheme, colors: darkColors};
export type Theme = typeof lightTheme;