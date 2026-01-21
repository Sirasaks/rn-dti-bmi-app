import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  //ใช้ useEffect เพื่อหน่วงเวลาหน้าจอ 3 วินาทีแล้วเปลี่ยนหน้า /bmi
  useEffect(() => {
    setTimeout(() => {
      router.replace("/bmi");
    }, 3000);
  }, []);

  return (
    <View className="flex-1 justify-center items-center bg-slate-400 ">
      <Image
        source={require("@/assets/images/body-mass-index.png")}
        style={styles.imglogo}
      />
      <Text className="text-3xl font-bold text-white">BMI Calculator</Text>
      <Text className="text-xl font-bold text-white mb-4">คำนวณ BMI</Text>

      <ActivityIndicator size="large" color="#fff" />
    </View>
  );
}
const styles = StyleSheet.create({
  imglogo: { width: 100, height: 100, marginTop: 50 },
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#64748B",
  },
});
