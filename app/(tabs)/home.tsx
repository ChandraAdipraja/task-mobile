import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";

import ConfirmModal from "@/components/ConfirmModal";
import { deleteTask, getTasks, updateTask } from "@/services/taskServices";
import { clearAuthStorage, getUser } from "@/store/authStorage";

type Task = {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type User = {
  id: string;
  name: string;
  email: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const [selectedDeleteTaskId, setSelectedDeleteTaskId] = useState<
    string | null
  >(null);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);

  const [selectedCompleteTaskId, setSelectedCompleteTaskId] = useState<
    string | null
  >(null);
  const [completeModalVisible, setCompleteModalVisible] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      const allTasks: Task[] = res.tasks || [];
      const pendingTasks = allTasks.filter((task) => !task.completed);
      setTasks(pendingTasks);
    } catch (err: any) {
      console.log("TASK ERROR:", err?.response?.data || err?.message);
    }
  };

  const fetchUser = async () => {
    const savedUser = await getUser();
    setUser(savedUser);
  };

  useFocusEffect(
    useCallback(() => {
      fetchTasks();
      fetchUser();
    }, []),
  );

  const handleLogout = async () => {
    await clearAuthStorage();
    router.replace("/login");
  };

  const openDeleteModal = (id: string) => {
    setSelectedDeleteTaskId(id);
    setDeleteModalVisible(true);
  };

  const closeDeleteModal = () => {
    setSelectedDeleteTaskId(null);
    setDeleteModalVisible(false);
  };

  const openCompleteModal = (id: string) => {
    setSelectedCompleteTaskId(id);
    setCompleteModalVisible(true);
  };

  const closeCompleteModal = () => {
    setSelectedCompleteTaskId(null);
    setCompleteModalVisible(false);
  };

  const confirmDelete = async () => {
    if (!selectedDeleteTaskId) return;

    try {
      await deleteTask(selectedDeleteTaskId);
      closeDeleteModal();
      fetchTasks();
    } catch (err: any) {
      console.log("DELETE ERROR:", err?.response?.data || err?.message);
    }
  };

  const confirmComplete = async () => {
    if (!selectedCompleteTaskId) return;

    try {
      await updateTask(selectedCompleteTaskId, { completed: true });
      closeCompleteModal();
      fetchTasks();
    } catch (err: any) {
      console.log("COMPLETE ERROR:", err?.response?.data || err?.message);
    }
  };

  const totalPending = tasks.length;

  return (
    <View className="flex-1 bg-slate-100">
      <View className="rounded-b-[28px] bg-white px-5 pb-6 pt-14 shadow-sm">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <Text className="text-sm text-slate-500">Welcome back,</Text>
            <Text className="text-2xl font-bold text-slate-900">
              {user?.name || "User"}
            </Text>
          </View>

          <Pressable
            onPress={handleLogout}
            className="rounded-2xl bg-slate-900 px-4 py-3"
          >
            <Text className="font-semibold text-white">Logout</Text>
          </Pressable>
        </View>

        <View className="mt-5 rounded-2xl bg-slate-100 p-4">
          <Text className="mb-1 text-xs text-slate-500">Pending Task</Text>
          <Text className="text-2xl font-bold text-slate-900">
            {totalPending}
          </Text>
        </View>
      </View>

      <View className="flex-1 px-5 pt-5">
        <Pressable
          onPress={() => router.push("/create")}
          className="mb-4 rounded-2xl bg-blue-600 py-4"
        >
          <Text className="text-center font-semibold text-white">
            + Tambah Task
          </Text>
        </Pressable>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="mt-16 items-center">
              <Text className="mb-3 text-5xl">🎉</Text>
              <Text className="text-lg font-bold text-slate-800">
                Semua task selesai
              </Text>
              <Text className="mt-1 text-center text-slate-500">
                Task yang sudah completed akan pindah ke tab Activity.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View className="mb-4 rounded-3xl bg-white p-5 shadow-sm">
              <Text className="mb-2 text-lg font-bold text-slate-900">
                {item.title}
              </Text>

              <Text className="mb-4 text-slate-500">
                {item.description || "Tidak ada deskripsi"}
              </Text>

              <View className="flex-row items-center justify-end gap-3">
                <Pressable
                  onPress={() => openCompleteModal(item.id)}
                  className="rounded-full bg-emerald-100 p-3"
                >
                  <Ionicons name="checkmark-done" size={20} color="#047857" />
                </Pressable>

                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/edit/[id]",
                      params: { id: item.id },
                    })
                  }
                  className="rounded-full bg-amber-100 p-3"
                >
                  <Ionicons name="create-outline" size={20} color="#b45309" />
                </Pressable>

                <Pressable
                  onPress={() => openDeleteModal(item.id)}
                  className="rounded-full bg-red-100 p-3"
                >
                  <Ionicons name="trash-outline" size={20} color="#dc2626" />
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>

      <ConfirmModal
        visible={deleteModalVisible}
        title="Hapus task?"
        message="Task yang dihapus tidak bisa dikembalikan."
        confirmText="Hapus"
        confirmVariant="danger"
        onCancel={closeDeleteModal}
        onConfirm={confirmDelete}
      />

      <ConfirmModal
        visible={completeModalVisible}
        title="Selesaikan task?"
        message="Task akan dipindahkan ke halaman Activity."
        confirmText="Complete"
        confirmVariant="success"
        onCancel={closeCompleteModal}
        onConfirm={confirmComplete}
      />
    </View>
  );
}
