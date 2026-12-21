import { ActivityIndicator, StyleSheet, useColorScheme } from "react-native";
import { getTheme } from "../helpers/appSettingsHelper";

import ThemedView from "./ThemedView";

const ThemedLoader = ({ style = {}, ...props }) => {
  const colorScheme = useColorScheme();
  const theme = getTheme({colorScheme});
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