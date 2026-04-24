import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

import { registerUser } from "../../services/authServices";
import { saveAccessToken, saveUser } from "../../store/authStorage";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password) {
      return Alert.alert("Error", "Semua field wajib diisi");
    }

    try {
      setLoading(true);

      const res = await registerUser({ name, email, password });

      // auto login setelah register
      await saveAccessToken(res.accessToken);
      await saveUser(res.user);

      Alert.alert("Sukses", "Register berhasil");

      router.replace("/(tabs)/home");
    } catch (err: any) {
      console.log("REGISTER ERROR message:", err?.message);
      console.log("REGISTER ERROR status:", err?.response?.status);
      console.log("REGISTER ERROR data:", err?.response?.data);
      console.log("REGISTER ERROR full:", err);

      Alert.alert(
        "Register gagal",
        err?.response?.data?.message || err?.message || "Terjadi kesalahan",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-slate-100">
      <Text className="text-3xl font-bold text-center mb-8">Register</Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        className="bg-white border p-4 rounded-xl mb-4"
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        className="bg-white border p-4 rounded-xl mb-4"
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        className="bg-white border p-4 rounded-xl mb-6"
      />

      <Pressable onPress={handleRegister} className="bg-black p-4 rounded-xl">
        <Text className="text-white text-center font-bold">
          {loading ? "Loading..." : "Register"}
        </Text>
      </Pressable>

      <Pressable onPress={() => router.replace("/login")} className="mt-4">
        <Text className="text-center text-gray-600">
          Sudah punya akun? Login
        </Text>
      </Pressable>
    </View>
  );
}
