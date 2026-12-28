import { ActivityIndicator, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";
import useUser from "../hooks/useUser";
import ThemedView from "./ThemedView";

const ThemedLoader = ({ style = {}, ...props }) => {
  const user = useUser();
  const theme = Colors[user.colorStyle];
  console.info('> components > ThemedLoader > .........Loading........');
  return(
    <ThemedView style={styles.viewStyle}>
      <ActivityIndicator size="large" color={theme.text}/>
    </ThemedView>
  );
};

export default ThemedLoader;

const styles =  StyleSheet.create({
  viewStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});