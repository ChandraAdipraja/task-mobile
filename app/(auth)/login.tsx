import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/AppButton";
import AppInput from "../../components/AppInput";
import { loginUser } from "../../services/authServices";
import { saveAccessToken, saveUser } from "../../store/authStorage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      return Alert.alert("Error", "Email & password wajib diisi");
    }

    try {
      setLoading(true);

      const res = await loginUser({
        email: email.trim(),
        password,
      });

      await saveAccessToken(res.accessToken);
      await saveUser(res.user);

      router.replace("/(tabs)/home");
    } catch (err: any) {
      console.log("LOGIN FLOW ERROR:", err);
      console.log("LOGIN FLOW ERROR message:", err?.message);
      console.log("LOGIN FLOW ERROR stack:", err?.stack);

      Alert.alert(
        "Login gagal",
        err?.response?.data?.message ||
          err?.message ||
          "Terjadi kesalahan saat login",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-slate-100"
    >
      <View className="flex-1 justify-center px-6">
        <Text className="mb-2 text-4xl font-bold text-slate-900">
          Welcome back
        </Text>
        <Text className="mb-8 text-slate-500">
          Login untuk melanjutkan ke task manager kamu.
        </Text>

        <View className="rounded-3xl bg-white p-5 shadow-sm">
          <AppInput
            label="Email"
            placeholder="Masukkan email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <AppInput
            label="Password"
            placeholder="Masukkan password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <AppButton
            title={loading ? "Loading..." : "Login"}
            onPress={handleLogin}
            disabled={loading}
          />
        </View>

        <Pressable onPress={() => router.push("/register")}>
          <Text className="mt-6 text-center text-slate-500">
            Belum punya akun? Register
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
