import { useCart } from "@/src/context/CartContext";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

/* ================================
   CONSTANTES DE NEGOCIO (FUERA)
   ================================ */

// Lead time por tamaño (en horas)
const LEAD_TIME_BY_SIZE: Record<string, number> = {
    "6 personas": 24,
    "12 personas": 48,
    "20 personas": 72,
};

// Horarios disponibles
const TIME_SLOTS = [
    { label: "9:00 - 12:00", value: "9-12" },
    { label: "12:00 - 15:00", value: "12-15" },
    { label: "15:00 - 18:00", value: "15-18" },
];

export default function ScheduleScreen() {
    const { items, setSchedule } = useCart();

    /* ================================
       ESTADO
       ================================ */
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

    /* ================================
       CÁLCULO DEL LEAD TIME
       ================================ */
    const requiredHours = useMemo(() => {
        if (items.length === 0) return 0;

        return Math.max(
            ...items.map(
                (item) => LEAD_TIME_BY_SIZE[item.size] ?? 24
            )
        );
    }, [items]);

    /* ================================
       FECHAS DISPONIBLES (14 días)
       ================================ */
    const availableDates = useMemo(() => {
        const dates: Date[] = [];
        const now = new Date();

        for (let i = 1; i <= 14; i++) {
            const d = new Date();
            d.setDate(now.getDate() + i);

            const diffHours =
                (d.getTime() - now.getTime()) / (1000 * 60 * 60);

            if (diffHours >= requiredHours) {
                dates.push(d);
            }
        }

        return dates;
    }, [requiredHours]);

    /* ================================
       HELPERS
       ================================ */
    const formatDate = (date: Date) =>
        date.toLocaleDateString("es-MX", {
            weekday: "short",
            day: "numeric",
            month: "short",
        });

    const isReady = Boolean(selectedDate && selectedSlot);

    /* ================================
       UI
       ================================ */
    return (
        <View className="flex-1 bg-[#fff7ed]">
            {/* HEADER */}
            <View className="flex-row items-center px-5 pt-12 pb-4">
                <TouchableOpacity onPress={() => router.back()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text className="ml-4 text-lg font-bold text-gray-800">
                    Seleccionar fecha y hora
                </Text>
            </View>

            <ScrollView className="px-5">
                {/* INFO */}
                <View className="bg-white rounded-xl p-4 mb-6 shadow">
                    <Text className="text-gray-700">
                        Tiempo mínimo de preparación:
                    </Text>
                    <Text className="font-bold text-amy-morado mt-1">
                        {requiredHours} horas
                    </Text>
                </View>

                {/* FECHAS */}
                <Text className="font-bold text-gray-800 mb-3">
                    Fecha disponible
                </Text>

                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    {availableDates.map((date) => {
                        const active =
                            selectedDate?.toDateString() ===
                            date.toDateString();

                        return (
                            <TouchableOpacity
                                key={date.toISOString()}
                                onPress={() => setSelectedDate(date)}
                                className={`px-4 py-3 rounded-xl mr-3 ${
                                    active ? "bg-amy-morado" : "bg-white"
                                }`}
                            >
                                <Text
                                    className={`${
                                        active ? "text-white" : "text-gray-800"
                                    }`}
                                >
                                    {formatDate(date)}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* HORARIOS */}
                <Text className="font-bold text-gray-800 mt-8 mb-3">
                    Horario
                </Text>

                <View className="flex-row flex-wrap">
                    {TIME_SLOTS.map((slot) => {
                        const active = selectedSlot === slot.value;

                        return (
                            <TouchableOpacity
                                key={slot.value}
                                onPress={() => setSelectedSlot(slot.value)}
                                className={`px-4 py-3 rounded-xl mr-3 mb-3 ${
                                    active ? "bg-amy-morado" : "bg-white"
                                }`}
                            >
                                <Text
                                    className={`${
                                        active ? "text-white" : "text-gray-800"
                                    }`}
                                >
                                    {slot.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            {/* FOOTER */}
            <View className="bg-white px-5 py-4 border-t border-gray-200">
                <TouchableOpacity
                    disabled={!isReady}
                    onPress={() => {
                        if (!selectedDate || !selectedSlot) return;

                        setSchedule({
                            date: selectedDate,
                            slot: selectedSlot,
                        });

                        router.push("/paymentMethod");
                    }}
                    className={`py-4 rounded-2xl ${
                        isReady ? "bg-amy-morado" : "bg-gray-300"
                    }`}
                >
                    <Text className="text-white text-center font-bold text-lg">
                        Continuar
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
