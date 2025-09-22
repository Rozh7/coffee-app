import { useState } from "react";
import { Pressable, Text } from "react-native";

export default function CustomButton({ title, onPress }) {
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      className={`p-4 rounded-xl w-full ${
        pressed ? "bg-[#5a3524]" : "bg-[#693f2b]"
      }`}
    >
      <Text className="text-white text-center font-semibold text-lg">
        {title}
      </Text>
    </Pressable>
  );
}
