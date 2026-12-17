import { StyleSheet, View, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ThemedView = ({ style = {}, safe = false, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const styles = StyleSheet.create({
    themeViewStyle: {
      backgroundColor: theme.background,
    }
  });
  const insets = useSafeAreaInsets();

  if (safe) {
    return (
      <View
        style={
          [
            styles.themeViewStyle,
            style,
            { paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right }
          ]
        } {...props}
      />
    );
  };

  return (
    <View
      style={[styles.themeViewStyle, style]} {...props}
    />
  );
};

export default ThemedView;

