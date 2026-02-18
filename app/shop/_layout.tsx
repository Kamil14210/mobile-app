import { Stack } from 'expo-router';

export default function ShopLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ title: 'Kategorie' }} 
      />
      <Stack.Screen 
        name="products" 
        options={{ title: 'Produkty' }} 
      />
      <Stack.Screen 
        name="[id]" 
        options={{ title: 'Szczegóły produktu' }} 
      />
    </Stack>
  );
}