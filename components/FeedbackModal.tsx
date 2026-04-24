import { Modal, Pressable, Text, View } from "react-native";

type Props = {
  visible: boolean;
  title: string;
  message: string;
  buttonText?: string;
  onClose: () => void;
};

export default function FeedbackModal({
  visible,
  title,
  message,
  buttonText = "Oke",
  onClose,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/40 px-6">
        <View className="w-full rounded-3xl bg-white p-6 items-center">
          <Text className="text-4xl mb-3">✨</Text>
          <Text className="text-xl font-bold text-slate-800 mb-2">{title}</Text>
          <Text className="text-slate-500 text-center mb-6">{message}</Text>

          <Pressable
            onPress={onClose}
            className="w-full rounded-2xl bg-slate-900 py-4 items-center"
          >
            <Text className="font-semibold text-white">{buttonText}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
