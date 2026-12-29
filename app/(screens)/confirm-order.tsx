import { useCart } from "@/src/context/CartContext";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

/* ================================
   HELPERS
   ================================ */
const formatDate = (date: Date | null) => {
    if (!date) return "No seleccionada";

    return date.toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

export default function ConfirmOrderScreen() {
    const { items, deliveryDate, deliverySlot } = useCart();

    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <View className="flex-1 bg-[#fff7ed]">
            {/* HEADER */}
            <View className="flex-row items-center px-5 pt-12 pb-4">
                <TouchableOpacity onPress={() => router.back()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>

                <Text className="ml-4 text-lg font-bold text-gray-800">
                    Confirmar pedido
                </Text>
            </View>

            <ScrollView className="px-5">
                {/* ENTREGA */}
                <View className="bg-white rounded-xl p-4 mb-6 shadow">
                    <Text className="font-bold text-gray-800 mb-1">
                        Entrega programada
                    </Text>

                    <Text className="text-gray-600">
                        Fecha: {formatDate(deliveryDate)}
                    </Text>

                    <Text className="text-gray-600">
                        Horario: {deliverySlot ?? "No seleccionado"}
                    </Text>
                </View>

                {/* PRODUCTOS */}
                {items.map((item) => (
                    <View
                        key={item.id}
                        className="bg-white rounded-xl shadow p-4 mb-4"
                    >
                        <Text className="font-bold text-gray-800">
                            {item.name}
                        </Text>

                        <Text className="text-gray-600 mt-1">
                            Tamaño: {item.size}
                        </Text>
                        <Text className="text-gray-600">
                            Sabor: {item.flavor}
                        </Text>
                        <Text className="text-gray-600">
                            Relleno: {item.filling}
                        </Text>
                        <Text className="text-gray-600">
                            Cobertura: {item.topping}
                        </Text>

                        <Text className="text-amy-morado font-bold mt-2">
                            ${item.price}.00
                        </Text>
                    </View>
                ))}
            </ScrollView>

            {/* FOOTER */}
            <View className="bg-white px-5 py-4 border-t border-gray-200">
                <View className="flex-row justify-between mb-3">
                    <Text className="text-gray-700 text-lg">
                        Total
                    </Text>
                    <Text className="text-amy-morado text-xl font-bold">
                        ${total}.00
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => router.push("/(screens)/SelectAddress")}
                    className="bg-amy-morado py-4 rounded-2xl"
                >
                    <Text className="text-white text-center font-bold text-lg">
                        Confirmar pedido
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
