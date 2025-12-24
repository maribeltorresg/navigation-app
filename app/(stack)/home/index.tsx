import { Link, router } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../components/shared/CustomButton";

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="px-10">

        <CustomButton className="mb-2" color="primary" onPress={() => router.push("/products")}>
          Productos
        </CustomButton>

        <CustomButton className="mb-2" color="secondary" onPress={() => router.push("/profile")}>
          Perfil
        </CustomButton>

        <CustomButton className="mb-2" color="tertiary" onPress={() => router.push("/settings")}>
          Ajustes
        </CustomButton>


        <Link href='/products' asChild className="mb-10">
          <CustomButton color="primary" variant="text-only">
            Productos
          </CustomButton>
        </Link>
        {/* <Link href='/products'>Productos</Link>
        <Link href='/profile'>Perfil</Link>
        <Link href='/settings'>Ajustes</Link> */}
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;
