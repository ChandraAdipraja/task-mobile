import { ActivityIndicator, Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
};

export default function AppButton({
  title,
  onPress,
  loading = false,
  variant = "primary",
  disabled = false,
}: Props) {
  const variantClass = {
    primary: "bg-slate-900",
    secondary: "bg-slate-200",
    danger: "bg-red-500",
  };

  const textClass = {
    primary: "text-white",
    secondary: "text-slate-800",
    danger: "text-white",
  };

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      className={`rounded-2xl py-4 items-center justify-center ${
        variantClass[variant]
      } ${disabled || loading ? "opacity-70" : ""}`}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === "secondary" ? "#0f172a" : "#fff"}
        />
      ) : (
        <Text className={`font-semibold text-base ${textClass[variant]}`}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
