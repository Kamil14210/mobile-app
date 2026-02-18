import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, useWindowDimensions, View } from 'react-native';
// Wszystkie produkty z wszystkich kategorii
const allProducts = [
  { id: '101', name: 'Laptop', price: 3999, category: 'Elektronika' },
  { id: '102', name: 'Telefon', price: 1999, category: 'Elektronika' },
  { id: '103', name: 'Tablet', price: 999, category: 'Elektronika' },
  { id: '201', name: 'T-shirt', price: 49, category: 'Odzież' },
  { id: '202', name: 'Jeansy', price: 99, category: 'Odzież' },
  { id: '203', name: 'Kurtka', price: 199, category: 'Odzież' },
  { id: '301', name: 'Książka 1', price: 29, category: 'Książki' },
  { id: '302', name: 'Książka 2', price: 39, category: 'Książki' },
  { id: '303', name: 'Książka 3', price: 34, category: 'Książki' },
  { id: '401', name: 'Słuchawki', price: 149, category: 'Akcesoria' },
  { id: '402', name: 'Kabel', price: 29, category: 'Akcesoria' },
  { id: '403', name: 'Etui', price: 19, category: 'Akcesoria' },
];
const sliderImages = [
  { id: '1', source: require('@/assets/images/sliders/BANER_1.png') },
  { id: '2', source: require('@/assets/images/sliders/BANER_2.png') },
  { id: '3', source: require('@/assets/images/sliders/BANER_3.png') },
]


export const categoryImages: Record<string, any> = {
  'katalog': require('@/assets/images/category_icons/katalog.png'),
  'magazyny-energii': require('@/assets/images/category_icons/magazyny-energii.png'),
   'all': require('@/assets/images/category_icons/all.png'),
};
const mainCategories = [
  { id: '1', name: 'Fotowoltaika', image: 'katalog' },
  { id: '2', name: 'Energetyka wiarowa', image: 'magazyny-energii' },
  { id: '3', name: 'Pompy ciepła', image: 'katalog' },
  { id: '4', name: 'Sieci teleinformatyczne', image: 'magazyny-energii' },
  { id: '5', name: 'Domy modułowe', image: 'katalog' },
  { id: '6', name: 'Smart Home', image: 'magazyny-energii' },
  { id: '7', name: 'Klimatyzatory', image: 'katalog' },
  { id: '8', name: 'Wszystkie kategorie', image: 'all' },
];

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [currentSlide, setCurrentSlide] = useState(0);
  // const [isFocused, setIsFocused] = useState(false);
  const colorScheme = useColorScheme();
  const [searchText, setSearchText] = useState('');

  const handleProductPress = (productId: string) => {
    router.push({
      pathname: '/shop/[id]',
      params: { id: productId },
    });
  };

  // Filtrowanie produktów na podstawie tekstu wyszukiwania
  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return [];

    return allProducts.filter(product =>
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );
  }, [searchText]);


  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.greeting}>
          Dzień dobry, {'{'}userName{'}'}
        </ThemedText>

        <ThemedView style={styles.searchContainer}>
          <MaterialCommunityIcons size={24} name="magnify" color={colorScheme === 'dark' ? '#fff' : '#000'} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, {
              color: colorScheme === 'dark' ? '#fff' : '#000',
              borderColor: colorScheme === 'dark' ? '#ccc' : '#000',
            }]}
            placeholder="Wyszukaj produkt..."
            placeholderTextColor={Colors[colorScheme ?? 'light'].tabIconDefault}
            value={searchText}
            onChangeText={setSearchText}
          />
          <MaterialCommunityIcons size={24} name="close" color={colorScheme === 'dark' ? '#fff' : '#000'} style={styles.deleteIcon} onPress={() => {setSearchText('')}} />
        </ThemedView>
        <Text>
          {/* Wyniki wyszukiwania */}
          {searchText.trim() && (
            <ThemedView style={styles.resultsContainer}>
              <ThemedText style={styles.resultsLabel}>
                Znaleziono: {filteredProducts.length} produktów
              </ThemedText>
              <FlatList
                data={filteredProducts}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <TouchableOpacity style={styles.productItem} onPress={() => handleProductPress(item.id)}>
                    <ThemedView>
                      <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
                      <ThemedText style={styles.productCategory}>{item.category}</ThemedText>
                    </ThemedView>
                    <ThemedText type="defaultSemiBold" style={styles.productPrice}>
                      {item.price} zł
                    </ThemedText>
                  </TouchableOpacity>
                )}
              />
            </ThemedView>
          )}
        </Text>
        <Text>
          {/* Komunikat gdy nic nie znaleziono */}
          {searchText.trim() && filteredProducts.length === 0 && (
            <ThemedView style={styles.emptyContainer}>
              <ThemedText style={styles.emptyText}>
                Nie znaleziono produktów pasujących do "{searchText}"
              </ThemedText>
            </ThemedView>
          )}
        </Text>

        {/* Slider/Karuzela */}
        <View style={[styles.sliderContainer, { width }]}>
          <FlatList
            data={sliderImages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Image
                source={item.source}
                style={[styles.sliderImage, { width: width - 32 }]}
              />
            )}
            horizontal
            pagingEnabled
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const contentOffsetX = event.nativeEvent.contentOffset.x;
              const currentIndex = Math.round(contentOffsetX / (width - 32));
              setCurrentSlide(currentIndex);
            }}
          />
          {/* Dots indicator */}
          <ThemedView style={styles.dotsContainer}>
            {sliderImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  currentSlide === index ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </ThemedView>
        </View>
        {/* <FlatList
  data={mainCategories}
  horizontal
  showsHorizontalScrollIndicator={false}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.categoryList}
  renderItem={({ item }) => (
    <View style={styles.categoryBox}>
      <Text style={styles.categoryText} numberOfLines={2}>
        {item.name}
      </Text>
    </View>
  )}
/> */}


<ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={148} decelerationRate="fast" style={styles.categoryList}>
  {mainCategories.map(cat => (
    <View key={cat.id} style={styles.categoryBox}>
      <Image
        source={categoryImages[cat.image]}
        style={styles.categoryImg}
      />
      <Text style={styles.categoryText} numberOfLines={2}>{cat.name}</Text>
    </View>
  ))}
</ScrollView>

  <ThemedView  >
    <ThemedText type="subtitle">
  Wszystkie kategorie
<IconSymbol
          size={16}
          color="#808080"
          name="chevron.right"
        />
  </ThemedText>
  </ThemedView>



          {/* <View style={styles.categoryList} >
            {mainCategories.map(category => (
              <ThemedText key={category.id} style={styles.categoryBox}>
                {category.name}
              </ThemedText>
            ))
          }
          </View> */}
      </ThemedView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
  },
  greeting: {
    marginBottom: 20,
  },
  categoryList:{
    flexDirection: 'row',
    overflow: 'scroll',
    overflowX: 'hidden',
    overflowY: 'hidden',
    width: '100%',
    maxHeight: 140,
  },
  categoryBox: {
    width: 140, 
  height: 120,
  borderWidth: 0,
  borderColor: '#ccc',
  borderRadius: 5,
  marginRight: 8,
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#3f3c3c',},

categoryText:{
  textAlign: 'center',
  fontSize: 14,
  color: '#fff',
  },

  categoryImg: { 
    width: 40, 
    height: 50, 
    marginBottom: 8, 
    resizeMode: 'contain',
    color: '#fff',
  },
  searchContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: 8,
    marginBottom: 24,
    borderBottomColor: 'transparent',
  },

  searchIcon: {
    marginRight: 8,
    fontSize: 18,
    position: 'absolute',
    left: 10,
    top: 10,
  },

  deleteIcon: {
    marginRight: 8,
    fontSize: 18,
    position: 'absolute',
    right: 10,
    top: 10,
  },
  searchInput: {
    // flex: 1,
    // fontSize: 16,
    padding: 10,
    paddingLeft: 36,
    paddingVertical: 8,
    borderWidth: 1,
    borderRadius: 5,
    // borderColor: '#ccc',
    backgroundColor: 'transparent',
    width: '100%',
    // outlineWidth: 0,
  },
  borderBottomColor: {
    borderBottomColor: 'transparent',
  },
  resultsContainer: {
    flex: 1,
    width: '100%',
    marginBottom: 24,
  },
  resultsLabel: {
    marginBottom: 12,
    fontSize: 14,
  },
  productItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#f5f5f5',
  },
  productCategory: {
    fontSize: 12,
    marginTop: 4,
  },
  productPrice: {
    color: '#4CAF50',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },

  sliderContainer: {
    height: 200,
    marginBottom: 24,
    justifyContent: 'center',
  },
  sliderImage: {
    height: 180,
    // marginHorizontal: 16,
    marginRight: 16,
    borderRadius: 8,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#4CAF50',
  },
  inactiveDot: {
    backgroundColor: '#ccc',
  },
});
