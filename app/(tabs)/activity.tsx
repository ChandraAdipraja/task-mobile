import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList, Text, View } from "react-native";

import { getTasks } from "@/services/taskServices";

type Task = {
  id: string;
  title: string;
  description?: string;
  completed?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type GroupedTasks = {
  date: string;
  data: Task[];
};

const formatDateLabel = (dateString?: string) => {
  if (!dateString) return "Tanggal tidak diketahui";

  const date = new Date(dateString);
  return date.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export default function ActivityScreen() {
  const [groupedTasks, setGroupedTasks] = useState<GroupedTasks[]>([]);

  const fetchCompletedTasks = async () => {
    try {
      const res = await getTasks();
      const tasks: Task[] = res.tasks || [];

      const completedTasks = tasks.filter((task) => task.completed);

      const groupedMap = completedTasks.reduce(
        (acc, task) => {
          const sourceDate = task.updatedAt || task.createdAt || "";
          const key = sourceDate ? sourceDate.slice(0, 10) : "unknown";

          if (!acc[key]) {
            acc[key] = [];
          }

          acc[key].push(task);
          return acc;
        },
        {} as Record<string, Task[]>,
      );

      const groupedArray = Object.entries(groupedMap)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([date, data]) => ({
          date,
          data,
        }));

      setGroupedTasks(groupedArray);
    } catch (err: any) {
      console.log("ACTIVITY ERROR:", err?.response?.data || err?.message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchCompletedTasks();
    }, []),
  );

  return (
    <View className="flex-1 bg-slate-100 px-5 pt-14">
      <Text className="text-2xl font-bold text-slate-900 mb-1">Activity</Text>
      <Text className="text-slate-500 mb-5">
        Riwayat task yang sudah selesai.
      </Text>

      <FlatList
        data={groupedTasks}
        keyExtractor={(item) => item.date}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center mt-16">
            <Text className="text-5xl mb-3">✅</Text>
            <Text className="text-lg font-bold text-slate-800">
              Belum ada activity
            </Text>
            <Text className="text-slate-500 mt-1 text-center">
              Task yang completed akan muncul di sini.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View className="mb-5">
            <Text className="mb-3 text-sm font-semibold text-slate-500">
              {formatDateLabel(item.date)}
            </Text>

            {item.data.map((task) => (
              <View
                key={task.id}
                className="mb-3 rounded-3xl bg-white p-5 shadow-sm"
              >
                <View className="flex-row items-start justify-between mb-2">
                  <Text className="flex-1 mr-3 text-base font-bold text-slate-900">
                    {task.title}
                  </Text>

                  <View className="rounded-full bg-emerald-100 px-3 py-1">
                    <Text className="text-xs font-semibold text-emerald-700">
                      Completed
                    </Text>
                  </View>
                </View>

                <Text className="text-slate-500">
                  {task.description || "Tidak ada deskripsi"}
                </Text>
              </View>
            ))}
          </View>
        )}
      />
    </View>
  );
}
