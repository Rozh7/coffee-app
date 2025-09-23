import { View, FlatList } from "react-native";
import CustomButton from "../../components/CustomButton";
import { useRef } from "react";
import { useStore } from "../../store";

export default function CategoryBar() {
  const categoryListRef = useRef(null);
  const category = useStore((state) => state.category);
  const setCategory = useStore((state) => state.setCategory);
  const categories = useStore((state) => state.allCategories);

  const renderCategoryButton = ({ item, index }) => (
    <View className="px-2">
      <CustomButton
        title={item.title}
        variant="outline"
        active={category === item.folder}
        onPress={() => {
          setCategory(item.folder);
          categoryListRef.current?.scrollToIndex({
            index,
            animated: true,
            viewPosition: 0.5,
          });
        }}
      />
    </View>
  );

  return (
    <View className=" pt-16 bg-[#fdfaf7] z-10">
      <FlatList
        ref={categoryListRef}
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={renderCategoryButton}
        keyExtractor={(item) => item.folder}
      />
    </View>
  );
}
