import { StyleSheet, View } from "react-native";
import { Colors } from "../constants/Colors";
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useUser from "../hooks/useUser";

const ThemedView = ({ style = {}, safe = false, ...props }) => {
  const user = useUser();
  const theme = Colors[user.colorStyle];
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

