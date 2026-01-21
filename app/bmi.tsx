import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text"; // ใช้ Text component ที่กำหนด Font Prompt ไว้แล้ว
import React, { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  // Text, // ลบ Text จาก react-native ออกเพื่อใช้ Text component ที่กำหนดเอง
  TouchableWithoutFeedback, // เพิ่ม TouchableOpacity สำหรับปุ่มรีเซ็ต
  View,
} from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmiResult, setBmiResult] = useState<string | null>(null);
  const calculateBmi = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (isNaN(w) || isNaN(h) || w <= 0 || h <= 0) {
      setBmiResult("กรุณาป้อนน้ำหนักและส่วนสูงที่ถูกต้อง");
      return;
    }

    const heightInMeters = h / 100;
    const bmi = w / (heightInMeters * heightInMeters);
    setBmiResult(`${bmi.toFixed(2)}`);
    Keyboard.dismiss();
  };

  const resetFields = () => {
    setWeight("");
    setHeight("");
    setBmiResult(null); // ล้างผลลัพธ์ BMI ด้วย
    Keyboard.dismiss();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <Image
            source={require("@/assets/images/body-mass-index.png")}
            style={styles.imglogo}
          />

          {/* ใช้ Text component ที่กำหนด Font Prompt แล้ว */}
          <Text className="text-3xl font-bold mt-4">BMI Calculator</Text>
          <Text className="text-base text-muted-foreground mb-4">
            คำนวณ BMI ของคุณ
          </Text>

          <Card className="w-full max-w-md border shadow-none mb-4">
            <CardContent className="gap-4">
              <View className="gap-2">
                <Label nativeID="weight-input">น้ำหนัก (กก.)</Label>
                <Input
                  nativeID="weight-input"
                  keyboardType="numeric"
                  placeholder="เช่น 65"
                  value={weight}
                  onChangeText={setWeight}
                />
              </View>

              <View className="gap-2">
                <Label nativeID="height-input">ส่วนสูง (ซม.)</Label>
                <Input
                  nativeID="height-input"
                  keyboardType="numeric"
                  placeholder="เช่น 170"
                  value={height}
                  onChangeText={setHeight}
                />
              </View>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button className="w-full" onPress={calculateBmi}>
                <Text>คำนวณ BMI</Text>
              </Button>
              <TouchableOpacity
                onPress={resetFields}
                className="w-full py-2 rounded-md items-center justify-center bg-gray-200 active:bg-gray-300"
              >
                <Text className="text-gray-800 font-medium">รีเซ็ต</Text>
              </TouchableOpacity>
            </CardFooter>
          </Card>

          <Card className=" w-full max-w-md border shadow-none mb-4">
            {bmiResult && (
              <Text className="text-lg font-semibold text-center mt-2">
                BMI ของคุณคือ: {bmiResult}
              </Text>
            )}
          </Card>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  imglogo: {
    width: 100,
    height: 100,
    marginTop: 50,
  },
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
  },
});
