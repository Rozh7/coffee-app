import { View } from "react-native";
import CategoryBar from "../features/menu/CategoryBar";
import Product from "../features/menu/Product";

export default function CoffeeMenuScreen() {
  return (
    <View className="flex-1 bg-[#fdfaf7] pt-20">
      <CategoryBar />

      <Product />
    </View>
  );
}
