import { products } from "@/store/products.store";
import { Redirect, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const ProductScreen = () => {

  const {id} = useLocalSearchParams();

  const product = products.find(item => item.id === id);

  if (!product) return <Redirect href='/'/>

  return <View className="px-4 mt-6">
    
    <Text className="font-work-black text-2xl">{product.title}</Text>
    <Text className="mt-2">{product.description}</Text>
    <Text className="mt-3 font-work-medium">{product.price}</Text>
    
  </View>
}
export default ProductScreen;