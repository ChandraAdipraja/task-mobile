import { Pressable, Text, View } from "react-native";

type Props = {
  task: {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
  };
  onEdit: () => void;
  onDelete: () => void;
};

export default function TaskCard({ task, onEdit, onDelete }: Props) {
  return (
    <View className="rounded-3xl bg-white p-5 mb-4 shadow-sm">
      <View className="flex-row items-start justify-between mb-3">
        <Text className="flex-1 text-lg font-bold text-slate-800 mr-3">
          {task.title}
        </Text>

        <View
          className={`px-3 py-1 rounded-full ${
            task.completed ? "bg-emerald-100" : "bg-amber-100"
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              task.completed ? "text-emerald-700" : "text-amber-700"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </Text>
        </View>
      </View>

      <Text className="text-slate-500 mb-4">
        {task.description || "Tidak ada deskripsi"}
      </Text>

      <View className="flex-row gap-3">
        <Pressable
          onPress={onEdit}
          className="flex-1 rounded-2xl bg-slate-900 py-3 items-center"
        >
          <Text className="font-semibold text-white">Edit</Text>
        </Pressable>

        <Pressable
          onPress={onDelete}
          className="flex-1 rounded-2xl bg-red-500 py-3 items-center"
        >
          <Text className="font-semibold text-white">Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}
