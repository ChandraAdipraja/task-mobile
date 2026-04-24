import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import { getAccessToken } from "@/store/authStorage";

export default function Index() {
  const [target, setTarget] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const token = await getAccessToken();

      if (token) {
        setTarget("/(tabs)/home");
      } else {
        setTarget("/(auth)/login");
      }
    };

    checkAuth();
  }, []);

  if (!target) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-100">
        <Text className="text-slate-600">Loading...</Text>
      </View>
    );
  }

  return <Redirect href={target as any} />;
}
