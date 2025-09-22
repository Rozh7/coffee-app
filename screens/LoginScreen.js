import { useState } from "react";
import { View, Text, Image, Pressable } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function LoginScreen({ navigation }) {
  return (
    <View
      className="flex-1 justify-center items-center  bg-[#fdfaf7]"
      contentContainerStyle={{
        justifyContent: "center",
        alignItems: "center",
        padding: 6,
      }}
    >
      <Image
        source={require("../assets/images/coffie-login.jpg")}
        className="w-48 h-48 mb-6 rounded-xl shadow-md"
        resizeMode="contain"
      />
      <View className="w-full bg-white p-6 rounded-2xl shadow-md">
        <CustomInput placeholder="Email" />
        <CustomInput placeholder="Password" secureTextEntry />
        <CustomButton
          title="Login"
          onPress={() => navigation.navigate("Main")}
        />
        <View className="flex-row justify-center mt-4">
          <Text className="text-gray-500">Don’t have an account? </Text>
          <Pressable onPress={() => navigation.navigate("Signup")}>
            <Text className="text-[#693f2b] font-semibold">Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
