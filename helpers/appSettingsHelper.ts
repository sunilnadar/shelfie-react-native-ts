import { Colors } from "../constants/Colors";
import { ColorSchemeName } from "react-native";

export const getTheme = ({colorScheme}: {colorScheme: ColorSchemeName | null}) => {
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  return theme;
};