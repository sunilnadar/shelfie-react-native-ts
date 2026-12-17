import { StyleSheet, View, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

const ThemedCard = ({ style = {}, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  const styles = StyleSheet.create({
    themeViewStyle: {
      backgroundColor: theme.uiBackground,
    },
    card: {
      borderRadius: 5,
      padding: 20
    }
  });

  return (
    <View style={[styles.themeViewStyle, styles.card, style]} {...props} />
  );
};

export default ThemedCard;

