import { ScrollView, StyleSheet, Text } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
// themed components
import ThemedText from "../../../components/ThemedText";
import ThemedButton from "../../../components/ThemedButton";
import ThemedView from "../../../components/ThemedView";
import Spacer from "../../../components/Spacer";
import ThemedCard from "../../../components/ThemedCard";
import ThemedLoader from "../../../components/ThemedLoader";

import useBooks from "../../../hooks/useBooks";
import { copyBookfromPayload } from "../../../helpers/dtHelper";
import { TypeBook } from "../../../lib/types";
import { useEffect, useState } from "react";
import { Colors } from "../../../constants/Colors";

const BookDetails = () => {
  const [book, setBook] = useState<TypeBook | null>(null);
  const { id } = useLocalSearchParams() || '';
  const { fetchBookById, deleteBook } = useBooks();
  const router = useRouter();

  const handleDelete = async () => {
    if (typeof id !== 'string') return;
    await deleteBook(id);
    setBook(null);
    router.replace("/books");
  };
  useEffect(() => {
    const loadBook = async () => {
      if (typeof id !== 'string') return;
      const bookData = await fetchBookById(id);
      setBook(copyBookfromPayload(bookData));
    };

    loadBook();
  }, [id, fetchBookById]);

  if (!book) {
    return (
      <ThemedView safe={true} style={styles.container}>
        <ThemedLoader />
      </ThemedView>
    );
  }

  return (
    <ThemedView safe={true} style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <ThemedCard style={styles.card}>
          <ThemedText style={styles.title}>{book?.title}</ThemedText>
          <ThemedText>Written by: {book?.author}</ThemedText>
          <Spacer/>

          <ThemedText title={true}>Book description:</ThemedText>
          <Spacer height={10} />
          <ThemedText>{book.description}</ThemedText>
        </ThemedCard>

        <ThemedButton style={styles.delete} onPress={handleDelete}>
          <Text style={styles.delText}>Delete Book</Text>
        </ThemedButton>
      </ScrollView>
    </ThemedView>
  );
};

export default BookDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "stretch",
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    marginVertical: 10,
  },
  card: {
    margin: 20
  },
  delete: {
    marginTop: 40,
    backgroundColor: Colors.warning,
    width: 200,
    alignSelf: "center"
  },
  delText: {
    color: "#fff",
    textAlign: "center"
  }
});