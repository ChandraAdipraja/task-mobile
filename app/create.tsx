import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

import { createTask } from "@/services/taskServices";

export default function CreateTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      return Alert.alert("Error", "Title wajib diisi");
    }

    try {
      setLoading(true);

      await createTask({
        title,
        description,
      });

      Alert.alert("Sukses", "Task berhasil dibuat");

      router.replace("/home"); // balik ke home
    } catch (err: any) {
      console.log("CREATE ERROR:", err?.response?.data);

      Alert.alert("Gagal", err?.response?.data?.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-slate-100">
      <Text className="text-2xl font-bold mb-6 text-center">Tambah Task</Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        className="bg-white border p-4 rounded-xl mb-4"
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        className="bg-white border p-4 rounded-xl mb-6"
      />

      <Pressable onPress={handleCreate} className="bg-green-600 p-4 rounded-xl">
        <Text className="text-white text-center font-bold">
          {loading ? "Loading..." : "Simpan"}
        </Text>
      </Pressable>
    </View>
  );
}
