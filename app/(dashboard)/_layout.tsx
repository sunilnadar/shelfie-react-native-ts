import { Tabs } from "expo-router";
import { useColorScheme, Text } from "react-native";
import { Colors } from "../../constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import UserOnly from '../../components/auth/UserOnly';

const DashboardLayout = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  return (
    <UserOnly>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: theme.navBackground, paddingTop: 10, height: 90 },
          tabBarActiveTintColor: theme.iconColorFocused,
          tabBarInactiveTintColor: theme.iconColor,
        }}
      >
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                color={focused ? theme.iconColorFocused : theme.iconColor}
                name={focused ? "person" : "person-outline"}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="books"
          options={{
            title: "Books",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                color={focused ? theme.iconColorFocused : theme.iconColor}
                name={focused ? "book" : "book-outline"}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="create"
          options={{
            title: "Create",
            tabBarIcon: ({ focused }) => (
              <Ionicons
                color={focused ? theme.iconColorFocused : theme.iconColor}
                name={focused ? "create" : "create-outline"}
                size={24}
              />
            ),
          }}
        />
        <Tabs.Screen 
          name="books/[id]"
          options={{
            href: null
          }} 
        />
      </Tabs>
    </UserOnly>
  );
};

export default DashboardLayout;