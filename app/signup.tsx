import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/text";
import { Link } from "expo-router";
import { View } from "react-native";

export default function SignUp() {
  return (
    <View className="flex-1  items-center bg-background p-4">
      <Card className="w-full max-w-md border-none shadow-none">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Create an Account
          </CardTitle>
          <CardDescription className="text-center">
            Enter your details to get started
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-4">
          <View className="gap-2">
            <Label nativeID="name">Full Name</Label>
            <Input placeholder="John Doe" aria-labelledby="name" />
          </View>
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
              placeholder="Create a password"
              aria-labelledby="password"
              secureTextEntry
            />
          </View>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button className="w-full" onPress={() => {}}>
            <Text>Sign Up</Text>
          </Button>

          <View className="flex-row justify-center gap-1">
            <Text className="text-sm text-muted-foreground">
              Already have an account?
            </Text>
            <Link href="/signin" asChild>
              <Text className="text-sm font-semibold text-primary">
                Sign In
              </Text>
            </Link>
          </View>
        </CardFooter>
      </Card>
    </View>
  );
}
