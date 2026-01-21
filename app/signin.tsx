import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

export default function SignIn() {
  const [checked, setChecked] = useState(false);

  return (
    <View className="flex-1  items-center bg-background p-4">
      <Card className="w-full max-w-md border-none shadow-none">
        <img src="user.png" alt="" />
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-center">
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-4">
          <View className="gap-2">
            <Label nativeID="email">Email</Label>
            <Input
              placeholder="m@example.com"
              aria-labelledby="email"
              keyboardType="email-address"
            />
          </View>
          <View className="gap-2">
            <Label nativeID="password">Password</Label>
            <Input
              placeholder="Your password"
              aria-labelledby="password"
              secureTextEntry
            />
          </View>
          <View className="flex-row items-center gap-2">
            <Checkbox checked={checked} onCheckedChange={setChecked} />
            <Text
              className="text-sm text-muted-foreground"
              onPress={() => setChecked(!checked)}
            >
              Remember me
            </Text>
          </View>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button className="w-full" onPress={() => {}}>
            <Text>Sign In</Text>
          </Button>

          <View className="flex-row justify-center gap-1">
            <Text className="text-sm text-muted-foreground">
              Don't have an account?
            </Text>
            <Link href="/signup" asChild>
              <Text className="text-sm font-semibold text-primary">
                Sign Up
              </Text>
            </Link>
          </View>
        </CardFooter>
      </Card>
    </View>
  );
}
