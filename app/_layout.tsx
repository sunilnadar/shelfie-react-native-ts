import { useColorScheme } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../constants/Colors";
import { UserProvider } from "../contexts/UserContext";
import { BooksProvider } from "../contexts/BooksContext";

const RootLayout = () => {
  const colorScheme = useColorScheme();
  console.info('> _layout > ColorScheme > ', colorScheme);
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];
  return (
    <UserProvider>
      <BooksProvider>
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
            headerShown: false,
            // Let dashboard screens rotate with the device; other routes keep the app's default orientation.
            orientation: 'default',
          }} />
          <Stack.Screen name="index" options={{ title: 'Home' }} />
          <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        </Stack>
      </BooksProvider>
    </UserProvider>
  );
};

export default RootLayout;
