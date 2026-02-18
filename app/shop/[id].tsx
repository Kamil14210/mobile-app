import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const allProducts: Record<string, { id: string; name: string; price: number; description: string }> = {
  '101': { id: '101', name: 'Laptop', price: 3999, description: 'Wydajny laptop do pracy' },
  '102': { id: '102', name: 'Telefon', price: 1999, description: 'Smartfon z super kamerą' },
  '103': { id: '103', name: 'Tablet', price: 999, description: 'Tablet do czytania i pracy' },
  '201': { id: '201', name: 'T-shirt', price: 49, description: 'Wygodny bawełniany t-shirt' },
  '202': { id: '202', name: 'Jeansy', price: 99, description: 'Klasyczne jeansy' },
  '203': { id: '203', name: 'Kurtka', price: 199, description: 'Ciepła zimowa kurtka' },
  '301': { id: '301', name: 'Książka 1', price: 29, description: 'Interesująca powieść' },
  '302': { id: '302', name: 'Książka 2', price: 39, description: 'Science fiction' },
  '303': { id: '303', name: 'Książka 3', price: 34, description: 'Thriller' },
  '401': { id: '401', name: 'Słuchawki', price: 149, description: 'Bezprzewodowe słuchawki' },
  '402': { id: '402', name: 'Kabel', price: 29, description: 'Solidny kabel USB' },
  '403': { id: '403', name: 'Etui', price: 19, description: 'Ochronne etui na telefon' },
};

export default function ProductDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const product = allProducts[id as string];

  if (!product) {
    return (
      <View style={styles.container}>
        <Text>Produkt nie znaleziony</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>{product.price} zł</Text>
      <Text style={styles.description}>{product.description}</Text>

      <TouchableOpacity style={styles.buyButton}>
        <Text style={styles.buyButtonText}>Dodaj do koszyka</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>Wróć</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  price: {
    fontSize: 24,
    color: '#27ae60',
    fontWeight: '600',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    marginBottom: 32,
  },
  buyButton: {
    backgroundColor: '#1f3a84',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    alignItems: 'center',
  },
  buyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  backButton: {
    backgroundColor: '#ecf0f1',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
});