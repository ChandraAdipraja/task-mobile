import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

import { getTaskById, updateTask } from "@/services/taskServices";

export default function EditTask() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const fetchTaskDetail = async () => {
      try {
        if (!id) return;

        const res = await getTaskById(id);
        const task = res.task || res.data || res;

        setTitle(task.title || "");
        setDescription(task.description || "");
        setCompleted(!!task.completed);
      } catch (err: any) {
        console.log("DETAIL ERROR:", err?.response?.data || err?.message);
        Alert.alert("Error", "Gagal mengambil detail task");
      } finally {
        setPageLoading(false);
      }
    };

    fetchTaskDetail();
  }, [id]);

  const handleUpdate = async () => {
    if (!title.trim()) {
      return Alert.alert("Error", "Title wajib diisi");
    }

    try {
      setLoading(true);

      await updateTask(id!, {
        title,
        description,
        completed,
      });

      Alert.alert("Sukses", "Task berhasil diupdate");
      router.replace("/home");
    } catch (err: any) {
      console.log("UPDATE ERROR:", err?.response?.data || err?.message);
      Alert.alert(
        "Gagal",
        err?.response?.data?.message || "Terjadi kesalahan saat update",
      );
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-100">
        <Text className="text-slate-700">Loading...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 justify-center px-6 bg-slate-100">
      <Text className="text-2xl font-bold mb-6 text-center">Edit Task</Text>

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
        className="bg-white border p-4 rounded-xl mb-4"
      />

      <Pressable onPress={handleUpdate} className="bg-blue-600 p-4 rounded-xl">
        <Text className="text-white text-center font-bold">
          {loading ? "Loading..." : "Update"}
        </Text>
      </Pressable>
    </View>
  );
}
