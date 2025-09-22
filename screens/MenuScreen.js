import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialIcons } from "@expo/vector-icons";
import CoffeeMenuScreen from "./CoffeeMenuScreen";
import FavoritesScreen from "./FavoritesScreen";
import ContactScreen from "./ContactScreen";

const Tab = createBottomTabNavigator();

export default function MenuScreen() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#693f2b",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: {
          backgroundColor: "#fdfaf7",
          height: 72,
          paddingBottom: 10,
        },
        tabBarLabelStyle: { fontSize: 14, fontWeight: "600" },
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Menu") iconName = "local-cafe";
          if (route.name === "Favorites") iconName = "favorite";
          if (route.name === "Contact Us") iconName = "chat";

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        initialRouteName="Menu"
        name="Menu"
        component={CoffeeMenuScreen}
      />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Contact Us" component={ContactScreen} />
    </Tab.Navigator>
  );
}
