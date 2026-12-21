import { useColorScheme } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import useUser from "../../hooks/useUser";
import GuestOnly from '../../components/auth/GuestOnly';

const AuthLayout = () => {
  const { user } = useUser();
  console.info('> (auth) > _layout > user >', user);
  const colorScheme = useColorScheme();
  return (
    <GuestOnly>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{
        headerShown: false,
        animation: 'none',
      }}>
      </Stack>
    </GuestOnly>
  );
};

export default AuthLayout;
