import { View, Text, Image, ScrollView, Pressable } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function ProductDetailsScreen({ route }) {
  const { product } = route.params;
  const navigation = useNavigation();

  return (
    <View className="flex-1 bg-[#fdfaf7]">
      {/* Header Image */}
      <View className="w-full h-96 relative">
        <Image
          source={product.image}
          className="w-full h-full"
          resizeMode="cover"
        />

        {/* Back Button */}
        <Pressable
          onPress={() => navigation.goBack()}
          className="absolute top-12 left-4 bg-white/90 p-3 rounded-full shadow-md"
        >
          <MaterialIcons name="arrow-back" size={26} color="#693f2b" />
        </Pressable>
      </View>

      {/* Scrollable Details Sheet */}
      <ScrollView
        className="flex-1 -mt-10 bg-white rounded-t-3xl shadow-lg"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Product Info */}
        <View className="px-6 pt-6">
          <Text className="text-3xl font-extrabold text-[#3e2723]">
            {product.name}
          </Text>
          <Text className="text-gray-500 text-lg mt-2">
            {product.description}
          </Text>

          {/* Price */}
          <Text className="text-[#693f2b] font-bold text-2xl mt-4">
            ${product.price}
          </Text>
        </View>

        {/* Long Description */}
        {product.longDescription && (
          <View className="px-6 mt-8">
            <Text className="text-lg font-semibold text-[#3e2723] mb-2">
              About this item
            </Text>
            <Text className="text-gray-700 leading-6">
              {product.longDescription}
            </Text>
          </View>
        )}

        {/* Ingredients */}
        {product.ingredients && (
          <View className="px-6 mt-8">
            <Text className="text-lg font-semibold text-[#3e2723] mb-3">
              Ingredients
            </Text>
            {product.ingredients.map((ing, i) => (
              <Text key={i} className="text-gray-600 text-base mb-1">
                • {ing}
              </Text>
            ))}
          </View>
        )}

        {/* Nutrition */}
        {product.nutrition && (
          <View className="px-6 mt-8 mb-4">
            <Text className="text-lg font-semibold text-[#3e2723] mb-3">
              Nutrition Facts
            </Text>
            {Object.entries(product.nutrition).map(([key, value]) => (
              <View
                key={key}
                className="flex-row justify-between border-b border-gray-200 py-2"
              >
                <Text className="text-gray-600">{key}</Text>
                <Text className="text-gray-800 font-medium">{value}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Order Button */}
      <View className="absolute bottom-6 left-0 right-0 px-6">
        <Pressable
          onPress={() => console.log("Added to cart:", product.name)}
          className="bg-[#693f2b] flex-row items-center justify-center py-5 rounded-2xl shadow-lg"
        >
          <MaterialIcons name="shopping-cart" size={24} color="white" />
          <Text className="text-white text-lg font-semibold ml-3">
            Add to Cart
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
