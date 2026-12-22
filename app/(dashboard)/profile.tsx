import { ScrollView, StyleSheet, Text } from 'react-native';
import Spacer from "../../components/Spacer";
import ThemedButton from '../../components/ThemedButton';
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import useUser from '../../hooks/useUser';

const Profile = () => {
  const { user, logout } = useUser();
  return (
    <ThemedView style={styles.container} safe={true}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <ThemedText title={true} style={styles.heading}>
          {user?.email ?? "Missing Profile"}
        </ThemedText>
        <Spacer />

        <ThemedText>Time to start reading some books...</ThemedText>
        <Spacer />

        <ThemedButton onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </ThemedButton>
      </ScrollView>
    </ThemedView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
  logoutText: {
    color: '#f2f2f2'
  }
});