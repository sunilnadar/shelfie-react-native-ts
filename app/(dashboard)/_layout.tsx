import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "../../constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import UserOnly from '../../components/auth/UserOnly';
import { useEffect, useState } from "react";
import * as ScreenOrientation from "expo-screen-orientation";

const DashboardLayout = () => {
  const [isLandscape, setIsLandscape] = useState(false);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  useEffect(() => {
    // Read the current orientation on mount and keep it updated as the device rotates.
    let isMounted = true;
    const updateOrientation = (orientation: ScreenOrientation.Orientation) => {
      setIsLandscape(
        orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
        orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT
      );
    };
    // Subscribe before reading the initial value so quick rotations are not missed.
    const subscription = ScreenOrientation.addOrientationChangeListener(
      ({ orientationInfo }) => updateOrientation(orientationInfo.orientation)
    );

    ScreenOrientation.getOrientationAsync()
      .then((orientation) => {
        // The async read may finish after this layout has unmounted.
        if (isMounted) updateOrientation(orientation);
      })
      .catch((error) => {
        console.warn("> (dashboard) > _layout > orientation >", error.message);
      });

    return () => {
      isMounted = false;
      // Avoid retaining a listener after leaving the dashboard.
      subscription.remove();
    };
  }, []);

  return (
    <UserOnly>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: theme.navBackground,
            // Use less vertical space when the dashboard is in landscape.
            paddingTop: isLandscape ? 4 : 10,
            height: isLandscape ? 64 : 90,
          },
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