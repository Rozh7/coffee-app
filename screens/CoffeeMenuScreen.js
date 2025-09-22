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
import { useNavigation } from "@react-navigation/native";
import { PRODUCTS } from "../Services/products";
import { categories } from "../Services/categories";

export default function CoffeeMenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categoryListRef = useRef(null);
  const navigation = useNavigation();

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

  const renderProduct = ({ item }) => (
    <Pressable
      onPress={() => navigation.navigate("ProductDetails", { product: item })}
      className="bg-white rounded-2xl mr-4 w-60 shadow-md overflow-hidden"
    >
      <Image source={item.image} className="w-full h-36" resizeMode="cover" />
      <View className="p-3 flex-1 justify-between">
        <View>
          <Text className="text-base font-semibold text-[#693f2b]">
            {item.name}
          </Text>
          <Text className="text-gray-500 text-sm mt-1">{item.description}</Text>
          <Text className="text-[#693f2b] font-bold mt-1 text-sm">
            ${item.price}
          </Text>
        </View>

        {/* Cart Button */}
        <Pressable
          onPress={() => console.log("Ordering:", item.name)}
          className="absolute bottom-3 right-3 bg-[#693f2b] p-2 rounded-full shadow-md"
        >
          <MaterialIcons name="shopping-cart" size={18} color="white" />
        </Pressable>
      </View>
    </Pressable>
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
      className={`px-4 py-2 mr-2 rounded-full border flex flex-row items-center justify-center ${
        selectedCategory === item.folder
          ? "bg-[#693f2b] border-[#693f2b]"
          : "bg-white border-gray-300"
      } shadow-sm`}
    >
      <Text
        className={`font-semibold text-md ${
          selectedCategory === item.folder ? "text-white" : "text-gray-700"
        }`}
      >
        {item.title}
      </Text>
    </Pressable>
  );

  const filteredCategories =
    selectedCategory === "all"
      ? categories
      : categories.filter((cat) => cat.folder === selectedCategory);

  return (
    <View className="flex-1 bg-[#fdfaf7]">
      {/* Category Bar */}
      <View className="px-4 pt-16  bg-[#fdfaf7] z-10 shadow-sm">
        <FlatList
          ref={categoryListRef}
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={renderCategoryButton}
          keyExtractor={(item) => item.folder}
          contentContainerStyle={{ paddingRight: 16 }}
          style={{ height: 50 }} // reduced height
          className="pb-2"
        />
      </View>

      {/* Products */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
      >
        {filteredCategories.map((cat) => {
          const products = getProducts(cat.folder);
          if (products.length === 0) return null;

          return (
            <View key={cat.folder} className="mb-6">
              <Text className="text-xl font-bold text-[#693f2b] mb-3">
                {cat.title}
              </Text>
              <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                renderItem={renderProduct}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingRight: 16 }}
                style={{ height: 220 }} // reduced height for cards
              />
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
