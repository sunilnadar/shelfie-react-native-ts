import { useColorScheme } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../constants/Colors";
import { UserProvider } from "../contexts/UserContext";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  console.log('colorScheme', colorScheme);
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  return (
    <UserProvider>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{
        title: 'Shelfie App',
        headerStyle: { backgroundColor: theme.navBackground },
        headerTintColor: theme.title,
      }}>
        <Stack.Screen name="(auth)" options={{
          headerShown: false
        }} />
        <Stack.Screen name="(dashboard)" options={{
          headerShown: false
        }} />
        <Stack.Screen name="index" options={{ title: 'Home' }} />
      </Stack>
    </UserProvider>
  );
};

export default RootLayout;
