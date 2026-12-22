import { Colors } from "../constants/Colors";
import { ColorSchemeName } from "react-native";

/** Selects the app palette for the active system color scheme, defaulting to light. */
export const getTheme = ({colorScheme}: {colorScheme: ColorSchemeName | null}) => {
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  return theme;
};