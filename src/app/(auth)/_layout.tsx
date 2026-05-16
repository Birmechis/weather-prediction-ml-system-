import { Stack, Redirect } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { View, ActivityIndicator } from "react-native";

export default function AuthLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E8F4FD" }}>
        <ActivityIndicator size="large" color="#0369A1" />
      </View>
    );
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}

