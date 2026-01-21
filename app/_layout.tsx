import { Prompt_400Regular, Prompt_500Medium, Prompt_700Bold } from '@expo-google-fonts/prompt';
import { useFonts } from 'expo-font';
import { Stack } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import "../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Prompt_400Regular,
    Prompt_500Medium,
    Prompt_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#F8FAFF" },
          headerTitleStyle: { color: "#0F172A" },
          headerTintColor: "#0F172A",
        }}
      />

      <Stack.Screen
        name="signin"
        options={{
          title: "Sign In",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#F8FAFF" },
          headerTitleStyle: { color: "#0F172A" },
          headerTintColor: "#0F172A",
          headerBackButtonDisplayMode: "minimal",
        }}
      />

      <Stack.Screen
        name="signup"
        options={{
          title: "Create account",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#F8FAFF" },
          headerTitleStyle: { color: "#0F172A" },
          headerTintColor: "#0F172A",
          headerBackButtonDisplayMode: "minimal",
        }}
      />
    </Stack>
  );
}
