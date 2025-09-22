import { View, Text, Image, Pressable } from "react-native";
import CustomInput from "../components/CustomInput";
import CustomButton from "../components/CustomButton";

export default function SignupScreen({ navigation }) {
  return (
    <View
      className="flex-1 items-center justify-center bg-[#fdfaf7]"
      contentContainerStyle={{
        justifyContent: "center",
        alignItems: "center",
        padding: 6,
      }}
    >
      <Image
        source={require("../assets/images/coffie-login.jpg")}
        className="w-44 h-44 mb-6 rounded-xl shadow-md"
        resizeMode="contain"
      />
      <View className="w-full bg-white p-6 rounded-2xl shadow-md">
        <Text className="text-2xl font-bold text-center text-[#693f2b] mb-6">
          Create Account
        </Text>
        <CustomInput placeholder="Full Name" />
        <CustomInput placeholder="Email" />
        <CustomInput placeholder="Password" secureTextEntry />
        <CustomInput placeholder="Confirm Password" secureTextEntry />
        <CustomButton
          title="Sign Up"
          onPress={() => navigation.navigate("Main")}
        />
        <View className="flex-row justify-center mt-4">
          <Text className="text-gray-500">Already have an account? </Text>
          <Pressable onPress={() => navigation.navigate("Login")}>
            <Text className="text-[#693f2b] font-semibold">Login</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
