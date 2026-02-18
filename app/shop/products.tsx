import { ThemedText } from '@/components/themed-text';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
const allProducts: Record<string, Array<{ id: string; name: string; price: number }>> = {
  '1': [
    { id: '101', name: 'Laptop', price: 3999 },
    { id: '102', name: 'Telefon', price: 1999 },
    { id: '103', name: 'Tablet', price: 999 },
  ],
  '2': [
    { id: '201', name: 'T-shirt', price: 49 },
    { id: '202', name: 'Jeansy', price: 99 },
    { id: '203', name: 'Kurtka', price: 199 },
  ],
  '3': [
    { id: '301', name: 'Książka 1', price: 29 },
    { id: '302', name: 'Książka 2', price: 39 },
    { id: '303', name: 'Książka 3', price: 34 },
  ],
  '4': [
    { id: '401', name: 'Słuchawki', price: 149 },
    { id: '402', name: 'Kabel', price: 29 },
    { id: '403', name: 'Etui', price: 19 },
  ],
};

export default function ProductsScreen() {
  const router = useRouter();
  const { categoryId } = useLocalSearchParams();

  const products = allProducts[categoryId as string] || [];

  const handleProductPress = (productId: string) => {
    router.push({
      pathname: '/shop/[id]',
      params: { id: productId },
    });
  };

  return (
    <View style={styles.container}>
      <ThemedText style={styles.title}>Produkty</ThemedText>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.productButton}
            onPress={() => handleProductPress(item.id)}
          >
            <ThemedText  style={styles.productName}>{item.name}</ThemedText>
            <ThemedText style={styles.productPrice}>{item.price} zł</ThemedText>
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
  productButton: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 14,
    color: '#666',
  },
});