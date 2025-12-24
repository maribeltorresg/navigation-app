import { products } from "@/store/products.store";
import { Link } from "expo-router";
import { FlatList, Text, View } from "react-native";

const ProductsScreen = () => {
  return (
    <View className="px-4">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="mt-10">
            <Text className="font-work-black text-2xl">{item.title}</Text>
            <Text className="mt-2">{item.description}</Text>

            <View className="flex flex-row justify-between mt-4">
            <Text className="font-work-medium text-2xl">{item.price}</Text>
            <Link href={`/tabs/(stack)/products/${item.id}`} className="text-primary">Ver detalles</Link>
          </View>
          </View>
        )}
      />
    </View>
  );
};
export default ProductsScreen;
