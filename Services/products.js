// Services/products.js
export const PRODUCTS = {
  iced: [
    {
      id: "iced-1",
      name: "Iced Latte",
      description: "Cold milk & espresso",
      longDescription:
        "Our Iced Latte is a refreshing blend of espresso and chilled milk, poured over ice. Smooth and creamy with a bold coffee kick, it's perfect for hot days.",
      price: "3.50",
      image: require("../assets/images/menu/iced/1.jpg"),
      ingredients: ["Espresso", "Cold Milk", "Ice"],
      nutrition: {
        Calories: "120 kcal",
        Sugar: "10g",
        Caffeine: "80mg",
      },
    },
    {
      id: "iced-2",
      name: "Iced Cappuccino",
      description: "Espresso with cold milk foam",
      longDescription:
        "Chilled espresso topped with frothy cold milk foam. A perfect balance of bold espresso and light, airy texture.",
      price: "4.00",
      image: require("../assets/images/menu/iced/2.jpg"),
      ingredients: ["Espresso", "Cold Milk Foam", "Ice"],
      nutrition: {
        Calories: "110 kcal",
        Sugar: "8g",
        Caffeine: "75mg",
      },
    },
    {
      id: "iced-3",
      name: "Iced Mocha",
      description: "Chocolate espresso cold",
      longDescription:
        "A chocolate lover’s dream. Espresso mixed with chocolate syrup, chilled milk, and ice. Rich, sweet, and energizing.",
      price: "4.50",
      image: require("../assets/images/menu/iced/3.jpg"),
      ingredients: ["Espresso", "Chocolate Syrup", "Cold Milk", "Ice"],
      nutrition: {
        Calories: "210 kcal",
        Sugar: "18g",
        Caffeine: "90mg",
      },
    },
    {
      id: "iced-4",
      name: "Iced Americano",
      description: "Espresso with cold water",
      longDescription:
        "A simple, strong, and refreshing iced coffee. Espresso shots poured over cold water and ice for a crisp, bold flavor.",
      price: "3.00",
      image: require("../assets/images/menu/iced/4.jpg"),
      ingredients: ["Espresso", "Cold Water", "Ice"],
      nutrition: {
        Calories: "15 kcal",
        Sugar: "0g",
        Caffeine: "95mg",
      },
    },
    {
      id: "iced-5",
      name: "Iced Macchiato",
      description: "Espresso with a touch of milk",
      longDescription:
        "Espresso poured over cold milk with ice, creating a layered, flavorful iced coffee with a creamy finish.",
      price: "4.20",
      image: require("../assets/images/menu/iced/5.jpg"),
      ingredients: ["Espresso", "Cold Milk", "Ice"],
      nutrition: {
        Calories: "140 kcal",
        Sugar: "12g",
        Caffeine: "85mg",
      },
    },
  ],

  hot: [
    {
      id: "hot-1",
      name: "Latte",
      description: "Steamed milk & espresso",
      longDescription:
        "A classic café favorite. Smooth steamed milk combined with rich espresso for a creamy, comforting drink.",
      price: "3.50",
      image: require("../assets/images/menu/hot/1.jpg"),
      ingredients: ["Espresso", "Steamed Milk"],
      nutrition: {
        Calories: "150 kcal",
        Sugar: "12g",
        Caffeine: "80mg",
      },
    },
    {
      id: "hot-2",
      name: "Cappuccino",
      description: "Espresso & milk foam",
      longDescription:
        "Bold espresso topped with equal parts steamed milk and milk foam, creating a balanced and airy drink.",
      price: "4.00",
      image: require("../assets/images/menu/hot/2.jpg"),
      ingredients: ["Espresso", "Steamed Milk", "Milk Foam"],
      nutrition: {
        Calories: "120 kcal",
        Sugar: "10g",
        Caffeine: "75mg",
      },
    },
    {
      id: "hot-3",
      name: "Espresso",
      description: "Pure espresso shot",
      longDescription:
        "A rich, concentrated shot of coffee with intense flavor and aroma. The foundation of all coffee drinks.",
      price: "2.50",
      image: require("../assets/images/menu/hot/3.jpg"),
      ingredients: ["Espresso"],
      nutrition: {
        Calories: "5 kcal",
        Sugar: "0g",
        Caffeine: "95mg",
      },
    },
    {
      id: "hot-4",
      name: "Mocha",
      description: "Chocolate & espresso",
      longDescription:
        "A decadent blend of espresso, steamed milk, and chocolate syrup. Sweet, rich, and satisfying.",
      price: "4.50",
      image: require("../assets/images/menu/hot/4.jpg"),
      ingredients: ["Espresso", "Steamed Milk", "Chocolate Syrup"],
      nutrition: {
        Calories: "220 kcal",
        Sugar: "20g",
        Caffeine: "90mg",
      },
    },
  ],

  tea: [
    {
      id: "tea-1",
      name: "Green Tea",
      description: "Refreshing green tea",
      longDescription:
        "A calming and revitalizing cup of green tea, rich in antioxidants with a light, grassy flavor.",
      price: "2.50",
      image: require("../assets/images/menu/tea/1.jpg"),
      ingredients: ["Green Tea Leaves", "Hot Water"],
      nutrition: {
        Calories: "0 kcal",
        Sugar: "0g",
        Caffeine: "30mg",
      },
    },
    {
      id: "tea-2",
      name: "Black Tea",
      description: "Strong black tea",
      longDescription:
        "A bold, robust tea with deep flavor and a gentle caffeine boost. Perfect with milk or honey.",
      price: "2.50",
      image: require("../assets/images/menu/tea/2.jpg"),
      ingredients: ["Black Tea Leaves", "Hot Water"],
      nutrition: {
        Calories: "0 kcal",
        Sugar: "0g",
        Caffeine: "40mg",
      },
    },
  ],

  drink: [
    {
      id: "drink-1",
      name: "Milkshake",
      description: "Chocolate milkshake",
      longDescription:
        "A creamy blend of chocolate ice cream, milk, and chocolate syrup. Sweet, cold, and indulgent.",
      price: "3.50",
      image: require("../assets/images/menu/drink/1.jpg"),
      ingredients: ["Milk", "Chocolate Ice Cream", "Chocolate Syrup"],
      nutrition: {
        Calories: "280 kcal",
        Sugar: "32g",
        Caffeine: "10mg",
      },
    },
    {
      id: "drink-2",
      name: "Smoothie",
      description: "Fruit smoothie",
      longDescription:
        "A refreshing and healthy mix of seasonal fruits, yogurt, and ice. Natural sweetness with a creamy texture.",
      price: "4.00",
      image: require("../assets/images/menu/drink/2.jpg"),
      ingredients: ["Mixed Fruits", "Yogurt", "Ice"],
      nutrition: {
        Calories: "200 kcal",
        Sugar: "25g",
        Caffeine: "0mg",
      },
    },
    {
      id: "drink-3",
      name: "Lemonade",
      description: "Fresh lemonade",
      longDescription:
        "Classic homemade lemonade made with freshly squeezed lemons, sugar, and chilled water.",
      price: "3.00",
      image: require("../assets/images/menu/drink/3.jpg"),
      ingredients: ["Lemon Juice", "Sugar", "Water", "Ice"],
      nutrition: {
        Calories: "100 kcal",
        Sugar: "20g",
        Caffeine: "0mg",
      },
    },
  ],

  sweet: [
    {
      id: "sweet-1",
      name: "Cheesecake",
      description: "Creamy cheesecake",
      longDescription:
        "Rich and creamy cheesecake with a buttery crust. A smooth and indulgent dessert.",
      price: "4.50",
      image: require("../assets/images/menu/sweet/1.jpg"),
      ingredients: ["Cream Cheese", "Sugar", "Eggs", "Graham Cracker Crust"],
      nutrition: {
        Calories: "320 kcal",
        Sugar: "22g",
        Caffeine: "0mg",
      },
    },
    {
      id: "sweet-2",
      name: "Donut",
      description: "Glazed donut",
      longDescription:
        "A soft, fluffy donut coated with sweet glaze. A classic treat for any time of the day.",
      price: "2.50",
      image: require("../assets/images/menu/sweet/2.jpg"),
      ingredients: ["Flour", "Sugar", "Yeast", "Glaze"],
      nutrition: {
        Calories: "250 kcal",
        Sugar: "15g",
        Caffeine: "0mg",
      },
    },
    {
      id: "sweet-3",
      name: "Croissant",
      description: "Buttery croissant",
      longDescription:
        "A flaky, buttery pastry baked to golden perfection. Light and airy inside with a crisp outside.",
      price: "3.00",
      image: require("../assets/images/menu/sweet/3.jpg"),
      ingredients: ["Flour", "Butter", "Yeast"],
      nutrition: {
        Calories: "270 kcal",
        Sugar: "6g",
        Caffeine: "0mg",
      },
    },
    {
      id: "sweet-4",
      name: "Brownie",
      description: "Chocolate brownie",
      longDescription:
        "A rich, fudgy brownie with deep chocolate flavor. Chewy on the edges and gooey in the center.",
      price: "3.50",
      image: require("../assets/images/menu/sweet/4.jpg"),
      ingredients: ["Chocolate", "Flour", "Sugar", "Butter"],
      nutrition: {
        Calories: "300 kcal",
        Sugar: "20g",
        Caffeine: "15mg",
      },
    },
    {
      id: "sweet-5",
      name: "Macaron",
      description: "Sweet French macaron",
      longDescription:
        "Delicate almond meringue cookies with a smooth, flavored filling. A sweet French classic.",
      price: "2.80",
      image: require("../assets/images/menu/sweet/5.jpg"),
      ingredients: ["Almond Flour", "Egg Whites", "Sugar", "Buttercream"],
      nutrition: {
        Calories: "90 kcal",
        Sugar: "10g",
        Caffeine: "0mg",
      },
    },
    {
      id: "sweet-6",
      name: "Cupcake",
      description: "Vanilla cupcake",
      longDescription:
        "Soft vanilla cupcake topped with creamy frosting. Sweet, moist, and delightful.",
      price: "3.20",
      image: require("../assets/images/menu/sweet/6.jpg"),
      ingredients: ["Flour", "Sugar", "Butter", "Vanilla"],
      nutrition: {
        Calories: "210 kcal",
        Sugar: "18g",
        Caffeine: "0mg",
      },
    },
    {
      id: "sweet-7",
      name: "Tart",
      description: "Fruit tart",
      longDescription:
        "A buttery pastry shell filled with custard and topped with fresh fruits. Sweet and refreshing.",
      price: "4.00",
      image: require("../assets/images/menu/sweet/7.jpg"),
      ingredients: ["Pastry Shell", "Custard", "Mixed Fruits"],
      nutrition: {
        Calories: "280 kcal",
        Sugar: "20g",
        Caffeine: "0mg",
      },
    },
  ],
};
