import { Modal, Pressable, Text, View } from "react-native";

type Props = {
  visible: boolean;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  confirmVariant?: "danger" | "success";
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmModal({
  visible,
  title = "Konfirmasi",
  message = "Apakah kamu yakin?",
  confirmText = "Ya",
  cancelText = "Batal",
  confirmVariant = "danger",
  onCancel,
  onConfirm,
}: Props) {
  const confirmClass =
    confirmVariant === "success" ? "bg-emerald-500" : "bg-red-500";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full rounded-3xl bg-white p-6">
          <Text className="mb-2 text-xl font-bold text-slate-900">{title}</Text>
          <Text className="mb-6 text-slate-500">{message}</Text>

          <View className="flex-row gap-3">
            <Pressable
              onPress={onCancel}
              className="flex-1 items-center rounded-2xl bg-slate-200 py-4"
            >
              <Text className="font-semibold text-slate-800">{cancelText}</Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              className={`flex-1 items-center rounded-2xl py-4 ${confirmClass}`}
            >
              <Text className="font-semibold text-white">{confirmText}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
