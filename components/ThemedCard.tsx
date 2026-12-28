import { StyleSheet, View } from "react-native";
import { Colors } from "../constants/Colors";
import useUser from "../hooks/useUser";

const ThemedCard = ({ style = {}, ...props }) => {
  const user = useUser();
  const theme = Colors[user.colorStyle];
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

