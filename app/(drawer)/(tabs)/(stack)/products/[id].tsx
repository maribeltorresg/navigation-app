import { products } from "@/store/products.store";
import { Redirect, useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";

const ProductScreen = () => {
  const { id } = useLocalSearchParams();
  const navigation = useNavigation();

  const product = products.find((item) => item.id === id);

  useEffect(() => {
    navigation.setOptions({
      title: product?.title ?? 'Producto',
    });
  }, [product]);

  if (!product) return <Redirect href="/" />;

  return (
    <View className="px-4 mt-6">
      <Text className="font-work-black text-2xl">{product.title}</Text>
      <Text className="mt-2">{product.description}</Text>
      <Text className="mt-3 font-work-medium">{product.price}</Text>
    </View>
  );
};
export default ProductScreen;
