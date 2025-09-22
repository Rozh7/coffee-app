import { View, Text } from "react-native";
import CustomButton from "../components/CustomButton";

export default function FavoritesScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-[#fdfaf7] px-6">
      <Text className="text-2xl font-bold text-[#693f2b] mb-6">Favorites</Text>
      <CustomButton title="View Favorites" />
    </View>
  );
}
