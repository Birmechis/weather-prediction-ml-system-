import { useAuth } from "@/contexts/AuthContext";
import { login } from "@/api/client";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const { signIn, isLoading: authLoading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClearStorage = async () => {
    Alert.alert(
      "Clear Storage",
      "This will log you out and clear all stored data. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert("Success", "Storage cleared. Please restart the app.");
            } catch (error) {
              Alert.alert("Error", "Failed to clear storage");
            }
          },
        },
      ]
    );
  };

  const handleLogin = async () => {
    console.log("Login attempt with email:", email);

    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    setLoading(true);
    try {
      console.log("Calling login function...");
      const tokenData = await login(email, password);
      console.log("Login successful, token:", tokenData);

      console.log("Calling signIn...");
      await signIn(tokenData);
      console.log("SignIn successful, navigating to home...");

      router.replace("/(tabs)/home");
    } catch (error) {
      console.error("Login error:", error);
      const message = error instanceof Error ? error.message : "Invalid email or password. Please try again.";
      Alert.alert("Login failed", message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoIcon}></Text>
          </View>
        </View>

        <Text style={styles.title}>EHWF-CS</Text>
        <Text style={styles.subtitle}>Empowering your harvest with intelligent weather.</Text>

        <View style={styles.card}>
          <Text style={styles.label}>PHONE OR EMAIL</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}>👤</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="Enter your credentials"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <View style={styles.passwordRow}>
            <Text style={styles.label}>PASSWORD</Text>
            <Pressable onPress={() => router.push("/(auth)/forgot-password")}>
              <Text style={styles.forgotPassword}>Forgot Password?</Text>
            </Pressable>
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputIcon}></Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="••••••••"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          <Pressable
            onPress={handleLogin}
            disabled={loading || authLoading}
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.loginButtonPressed,
              (loading || authLoading) && styles.loginButtonDisabled,
            ]}
          >
            <Text style={styles.loginButtonText}>
              {loading || authLoading ? "LOGGING IN..." : "LOGIN"}
            </Text>
          </Pressable>

          <View style={styles.signUpRow}>
            <Text style={styles.signUpText}>Don't have an account? </Text>
            <Pressable onPress={() => router.push("/(auth)/register")}>
              <Text style={styles.signUpLink}>Register</Text>
            </Pressable>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F4FD",
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logo: {
    width: 56,
    height: 56,
    backgroundColor: "#0369A1",
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  logoIcon: {
    fontSize: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#0369A1",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 20,
  },
  demoHint: {
    fontSize: 12,
    color: "#0369A1",
    marginBottom: 24,
    fontWeight: "600",
  },
  card: {
    width: "100%",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#6B7280",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    marginBottom: 16,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1F2937",
    height: "100%",
  },
  passwordRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  forgotPassword: {
    fontSize: 11,
    fontWeight: "700",
    color: "#0369A1",
  },
  loginButton: {
    backgroundColor: "#0369A1",
    borderRadius: 12,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#0369A1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonPressed: {
    opacity: 0.9,
  },
  loginButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
  },
  signUpRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  signUpText: {
    fontSize: 13,
    color: "#6B7280",
  },
  signUpLink: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0369A1",
  },
  badgesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 24,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#374151",
  },
  footer: {
    fontSize: 10,
    color: "#9CA3AF",
    letterSpacing: 1,
  },
  clearStorageButton: {
    marginTop: 16,
    padding: 12,
    backgroundColor: "#FEE2E2",
    borderRadius: 8,
    alignItems: "center",
  },
  clearStorageText: {
    fontSize: 12,
    color: "#DC2626",
    fontWeight: "600",
  },
});
