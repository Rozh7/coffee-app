import {
  View,
  Text,
  FlatList,
  Pressable,
  Image,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useStore } from "../../store";
import { useNavigation } from "@react-navigation/native";
import { PRODUCTS } from "../../Services/products";
import { categories } from "../../Services/categories";

export default function Product() {
  const navigation = useNavigation();
  const category = useStore((state) => state.category);

  const filteredCategories =
    category === "all"
      ? categories
      : categories.filter((cat) => cat.folder === category);

  const getProducts = (folder) =>
    folder === "all"
      ? [
          ...PRODUCTS.iced,
          ...PRODUCTS.hot,
          ...PRODUCTS.tea,
          ...PRODUCTS.drink,
          ...PRODUCTS.sweet,
        ]
      : PRODUCTS[folder] || [];

  const renderProduct = ({ item }) => (
    <Pressable
      onPress={() => navigation.navigate("ProductDetails", { product: item })}
      className="bg-white rounded-2xl mr-4 w-60 shadow-md overflow-hidden"
    >
      <Image
        source={item.image}
        className="w-full h-36 rounded-t-2xl"
        resizeMode="cover"
      />
      <View className="p-3 flex-1 justify-between">
        <View>
          <Text className="text-base font-semibold text-[#693f2b]">
            {item.name}
          </Text>
          <Text className="text-gray-500 text-sm mt-2">{item.description}</Text>
          <Text className="text-[#693f2b] font-bold mt-2 text-sm">
            ${item.price}
          </Text>
        </View>

        <Pressable
          onPress={() => console.log("Ordering:", item.name)}
          className="absolute bottom-3 right-3 bg-[#693f2b] p-3 rounded-full shadow-md"
        >
          <MaterialIcons name="shopping-cart" size={18} color="white" />
        </Pressable>
      </View>
    </Pressable>
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingHorizontal: 16,
        paddingTop: 16,
      }}
    >
      {filteredCategories.map((cat) => {
        const products = getProducts(cat.folder);
        if (!products.length) return null;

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
              style={{
                height: 240,
                padding: 4,

                backgroundColor: "transparent",
              }}
            />
          </View>
        );
      })}
    </ScrollView>
  );
}
