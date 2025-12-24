import CustomButton from "@/app/components/shared/CustomButton";
import { DrawerActions } from "@react-navigation/native";
import { Link, router, useNavigation } from "expo-router";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import CustomButton from "../../components/shared/CustomButton";

const HomeScreen = () => {

  const navigation = useNavigation();

  const onToggleDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer);
  }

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


        <Link href='/products' asChild className="mb-2">
          <CustomButton color="primary" variant="text-only">
            Productos
          </CustomButton>
        </Link>

        <CustomButton onPress={onToggleDrawer}>Abrir menú</CustomButton>
        {/* <Link href='/products'>Productos</Link>
        <Link href='/profile'>Perfil</Link>
        <Link href='/settings'>Ajustes</Link> */}
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;
