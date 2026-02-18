import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const categories = [
  { id: '1', name: 'Elektronika' },
  { id: '2', name: 'Odzież' },
  { id: '3', name: 'Książki' },
  { id: '4', name: 'Akcesoria' },
];

export default function CategoriesScreen() {
  const router = useRouter();

  const handleCategoryPress = (categoryId: string) => {
    router.push({
      pathname: '/shop/products',
      params: { categoryId },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kategorie</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.categoryButton}
            onPress={() => handleCategoryPress(item.id)}
          >
            <Text style={styles.categoryText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  categoryButton: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 18,
    fontWeight: '500',
  },
});