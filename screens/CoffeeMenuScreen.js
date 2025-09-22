// screens/CoffeeMenuScreen.js
import { useRef, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { PRODUCTS } from "../Services/products";
import { categories } from "../Services/categories";

export default function CoffeeMenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categoryListRef = useRef(null);

  const getProducts = (folder) => {
    if (folder === "all") {
      return [
        ...PRODUCTS.iced,
        ...PRODUCTS.hot,
        ...PRODUCTS.tea,
        ...PRODUCTS.drink,
        ...PRODUCTS.sweet,
      ];
    }
    return PRODUCTS[folder] || [];
  };

  const handleOrderPress = (item) => {
    console.log("Ordering:", item.name); // Replace with real order logic
  };

  const renderProduct = ({ item }) => (
    <View className="bg-white rounded-2xl mr-4 w-64 shadow-md overflow-hidden">
      <Image source={item.image} className="w-full h-40" resizeMode="cover" />
      <View className="p-4 flex-1 justify-between">
        <View>
          <Text className="text-lg font-semibold text-[#693f2b]">
            {item.name}
          </Text>
          <Text className="text-gray-500 text-sm mt-1">{item.description}</Text>
          <Text className="text-[#693f2b] font-bold mt-2 text-md">
            ${item.price}
          </Text>
        </View>

        <Pressable
          onPress={() => handleOrderPress(item)}
          className="absolute bottom-3 right-2 bg-[#693f2b] p-3 rounded-full shadow-md"
        >
          <MaterialIcons name="shopping-cart" size={20} color="white" />
        </Pressable>
      </View>
    </View>
  );

  const renderCategoryButton = ({ item, index }) => (
    <Pressable
      onPress={() => {
        setSelectedCategory(item.folder);
        categoryListRef.current?.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0.5,
        });
      }}
      className={`px-5 py-3 mr-2 rounded-full border ${
        selectedCategory === item.folder
          ? "bg-[#693f2b] border-[#693f2b]"
          : "bg-white border-gray-300"
      }`}
    >
      <Text
        className={`font-semibold text-lg ${
          selectedCategory === item.folder ? "text-white" : "text-gray-700"
        }`}
      >
        {item.title}
      </Text>
    </Pressable>
  );

  return (
    <View className="flex-1 bg-[#fdfaf7] px-4 pt-16">
      {/* Categories */}
      <FlatList
        ref={categoryListRef}
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderCategoryButton}
        keyExtractor={(item) => item.folder}
        className="py-2 mb-6 overflow-hidden"
        contentContainerStyle={{ paddingRight: 16 }}
      />

      {/* Products */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {categories
          .filter(
            (cat) =>
              selectedCategory === "all" || cat.folder === selectedCategory
          )
          .map((cat) => {
            const products = getProducts(cat.folder);
            if (products.length === 0) return null;

            return (
              <View key={cat.folder} className="mb-8">
                <Text className="text-2xl font-bold text-[#693f2b] mb-4">
                  {cat.title}
                </Text>
                <FlatList
                  data={products}
                  keyExtractor={(item) => item.id}
                  renderItem={renderProduct}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingRight: 16 }}
                  className="p-3 "
                />
              </View>
            );
          })}
      </ScrollView>
    </View>
  );
}
