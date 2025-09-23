import { useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function CustomButton({
  title,
  onPress,
  children,
  className = "",
  variant = "primary", // "primary" or "outline"
  active = false, // for outline
}) {
  const [pressed, setPressed] = useState(false);

  // Base styles
  const baseStyle = "flex-row items-center justify-center rounded-full shadow";

  // Background & border
  let bgStyle = "";
  let borderStyle = "";
  if (variant === "primary") {
    bgStyle = pressed ? "bg-[#5a3524]" : "bg-[#693f2b]";
    borderStyle = "border border-transparent";
  } else if (variant === "outline") {
    if (active) {
      bgStyle = pressed ? "bg-[#5a3524]" : "bg-[#693f2b]";
      borderStyle = "border border-[#693f2b]";
    } else {
      bgStyle = pressed ? "bg-gray-100" : "bg-white";
      borderStyle = "border border-gray-300";
    }
  }

  // Text styles
  const textStyle =
    variant === "primary"
      ? "text-white font-semibold text-lg"
      : active
      ? "text-white font-semibold text-lg"
      : "text-[#693f2b] font-semibold text-lg";

  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      className={`${baseStyle} ${bgStyle} ${borderStyle} px-5 py-2 ${className}`}
    >
      {title && <Text className={textStyle}>{title}</Text>}
      {children && <View>{children}</View>}
    </Pressable>
  );
}
