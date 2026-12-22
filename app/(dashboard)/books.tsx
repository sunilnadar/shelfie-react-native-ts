import { FlatList, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Spacer from '../../components/Spacer';
import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import ThemedCard from '../../components/ThemedCard';

import useBooks from '../../hooks/useBooks';
import { Colors } from "../../constants/Colors";

const Books = () => {
  const { books } = useBooks();
  const router = useRouter();
  const gotoBook = (bookId: string) => {
    console.info('> (dashboard) > books > gotoBook >', bookId);
    router.push(`/books/${bookId}`);
  };

  return (
    <ThemedView style={styles.container} safe={true}>
      <FlatList
        style={styles.flatList}
        data={books || []}
        keyExtractor={(item, i) => item.$id ?? String(i)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            <Spacer />
            <ThemedText title={true} style={styles.heading}>
              Your Reading List...
            </ThemedText>
            <Spacer />
          </>
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => {
            if (item.$id) gotoBook(item.$id);
          }}>
            <ThemedCard style={styles.card}>
              <ThemedText style={styles.title}>{item.title}</ThemedText>
              <ThemedText>Written by: {item.author}</ThemedText>
            </ThemedCard>
          </Pressable>
        )}
      />
    </ThemedView>
  );
};

export default Books;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "stretch",
  },
  flatList: {
    flex: 1,
  },
  heading: {
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
  list: {
    paddingBottom: 16,
  },
  card: {
    width: "90%",
    marginHorizontal: "5%",
    marginVertical: 10,
    padding: 10,
    paddingLeft: 14,
    borderLeftColor: Colors.primary,
    borderLeftWidth: 4
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  }
});