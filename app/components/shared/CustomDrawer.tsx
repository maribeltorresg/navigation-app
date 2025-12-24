import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { Text, View } from "react-native";

const CustomDrawer = (props: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView {...props}>
      <View className="h-[150px] bg-primary flex items-center justify-center mb-10">
        <View className="rounded-full size-24 flex items-center justify-center bg-tertiary">
          <Text className="text-3xl font-work-black">MT</Text>
        </View>
      </View>

      {/* DrawerItems */}
      <DrawerItemList {...props}/>
    </DrawerContentScrollView>
  );
};
export default CustomDrawer;
