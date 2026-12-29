import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PaymentMethodScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  const methods = [
    {
      id: "credit",
      name: "Credit card",
      image: "https://cdn-icons-png.flaticon.com/512/217/217425.png",
    },
    {
      id: "paypal",
      name: "Paypal",
      image: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg",
    },
    {
      id: "google_pay",
      name: "Google pay",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png",
    },
    {
      id: "visa",
      name: "Visa card",
      image:
        "https://seeklogo.com/images/V/visa-logo-A2F03F5FE0-seeklogo.com.png",
    },
    {
      id: "cash",
      name: "Cash on delivery",
      image: "https://cdn-icons-png.flaticon.com/512/2331/2331941.png",
    },
  ];

  const canContinue = Boolean(selected);

  return (
    <View className="flex-1 bg-[#fff7ed] pt-12">
      {/* HEADER */}
      <View className="flex-row items-center px-5 mb-6">
        <TouchableOpacity onPress={() => router.replace("/schedule")}>
          <Feather name="chevron-left" size={28} color="#E91E63" />
        </TouchableOpacity>

        <Text className="text-2xl font-bold text-gray-800 ml-3">
          Método de pago
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="px-5">
        <Text className="text-gray-600 text-lg mb-4">
          Selecciona un método de pago
        </Text>

        {methods.map((method) => {
          const active = selected === method.id;

          return (
            <TouchableOpacity
              key={method.id}
              onPress={() => setSelected(method.id)}
              className={`flex-row items-center justify-between bg-white rounded-2xl shadow p-4 mb-4 ${
                active ? "border-2 border-amy-morado" : ""
              }`}
            >
              {/* Left side */}
              <View className="flex-row items-center">
                <Image
                  source={{ uri: method.image }}
                  className="w-10 h-10 mr-4"
                  resizeMode="contain"
                />
                <Text className="text-gray-800 text-lg font-medium">
                  {method.name}
                </Text>
              </View>

              {/* Radio */}
              <View
                className={`w-6 h-6 rounded-full border-2 ${
                  active ? "border-amy-morado" : "border-gray-400"
                } items-center justify-center`}
              >
                {active && (
                  <View className="w-3 h-3 rounded-full bg-amy-morado" />
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* CONTINUE */}
        <TouchableOpacity
          disabled={!canContinue}
          onPress={() => router.push("/(screens)/confirm-order")}
          className={`w-full py-4 rounded-2xl mt-6 ${
            canContinue
              ? "bg-amy-morado"
              : "bg-gray-300"
          }`}
        >
          <Text className="text-white text-center text-xl font-bold">
            Continuar
          </Text>
        </TouchableOpacity>

        <View className="h-16" />
      </ScrollView>
    </View>
  );
}
