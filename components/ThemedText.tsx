import { Text, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

const ThemedText = ({ style = {}, title = false, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const textColor = title ? theme.title : theme.text;

  return (
    <Text style={[style, { color: textColor }]} {...props} />
  );
};

export default ThemedText;