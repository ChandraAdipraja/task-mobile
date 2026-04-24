import { Text, TextInput, TextInputProps, View } from "react-native";

type Props = TextInputProps & {
  label: string;
};

export default function AppInput({ label, ...props }: Props) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-sm font-medium text-slate-700">{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor="#94a3b8"
        className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-slate-800"
      />
    </View>
  );
}
