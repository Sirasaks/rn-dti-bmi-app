import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { router } from "expo-router";
import { View } from "react-native";

export default function Index() {
  return (

    <View className="flex-1 items-center justify-center bg-white gap-5">
      <Text className="text-xl font-bold ">
        Welcome to SAU!
      </Text>
      <Text className="text-xl font-bold ">
        ยินดีต้อนรับ
      </Text>

      <View className="gap-3 w-full px-10">
        <Button onPress={() => router.push("/signin")} size="lg">
          <Text className="text-white font-bold ">Login </Text>
        </Button>
        <Button onPress={() => router.push("/signup")} size="lg" variant="outline">
          <Text className="font-bold">Sign Up</Text>
        </Button>

      </View>
    </View>
  );
}
