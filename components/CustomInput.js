import { useState } from "react";
import { TextInput } from "react-native";

export default function CustomInput({ placeholder, secureTextEntry = false }) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      placeholder={placeholder}
      placeholderTextColor="#9ca3af"
      secureTextEntry={secureTextEntry}
      className={`p-4 mb-4 rounded-xl w-full bg-gray-50 border ${
        focused ? "border-[#693f2b]" : "border-gray-200"
      }`}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}
