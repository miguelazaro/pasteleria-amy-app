import { useCart } from "@/src/context/CartContext";
import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function CakeConfigScreen() {
    const { name } = useLocalSearchParams<{ name: string }>();
    const { addItem } = useCart();

    const [size, setSize] = useState("6 personas");
    const [flavor, setFlavor] = useState("Vainilla");
    const [filling, setFilling] = useState("Fresa");
    const [topping, setTopping] = useState("Chocolate");

    const priceBySize: Record<string, number> = {
        "6 personas": 20,
        "12 personas": 35,
        "20 personas": 55,
    };

    const totalPrice = priceBySize[size];

    const OptionGroup = ({
        title,
        options,
        value,
        onChange,
    }: {
        title: string;
        options: string[];
        value: string;
        onChange: (v: string) => void;
    }) => (
        <View className="mt-6">
            <Text className="font-bold text-gray-800 mb-3">{title}</Text>
            <View className="flex-row flex-wrap">
                {options.map((opt) => (
                    <TouchableOpacity
                        key={opt}
                        onPress={() => onChange(opt)}
                        className={`px-4 py-2 rounded-xl mr-3 mb-3 ${
                            value === opt ? "bg-amy-morado" : "bg-gray-100"
                        }`}
                    >
                        <Text
                            className={`${
                                value === opt ? "text-white" : "text-gray-700"
                            }`}
                        >
                            {opt}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
        </View>
    );

    return (
        <View className="flex-1 bg-[#fff7ed]">
            {/* HEADER */}
            <View className="flex-row items-center px-5 pt-12 pb-4">
                <TouchableOpacity onPress={() => router.back()}>
                    <Feather name="arrow-left" size={24} color="#333" />
                </TouchableOpacity>
                <Text className="ml-4 text-lg font-bold text-gray-800">
                    Personalizar pastel
                </Text>
            </View>

            <ScrollView className="px-5">
                <Text className="text-xl font-bold text-gray-800 mt-2">
                    {name}
                </Text>

                {/* OPCIONES */}
                <OptionGroup
                    title="Tamaño"
                    options={["6 personas", "12 personas", "20 personas"]}
                    value={size}
                    onChange={setSize}
                />

                <OptionGroup
                    title="Sabor"
                    options={["Vainilla", "Chocolate", "Red velvet"]}
                    value={flavor}
                    onChange={setFlavor}
                />

                <OptionGroup
                    title="Relleno"
                    options={["Fresa", "Chocolate", "Queso crema"]}
                    value={filling}
                    onChange={setFilling}
                />

                <OptionGroup
                    title="Cobertura"
                    options={["Chocolate", "Crema batida", "Fondant"]}
                    value={topping}
                    onChange={setTopping}
                />
            </ScrollView>

            {/* FOOTER */}
            <View className="bg-white px-5 py-4 border-t border-gray-200">
                <View className="flex-row justify-between items-center mb-3">
                    <Text className="text-gray-700">Precio total</Text>
                    <Text className="text-amy-morado text-xl font-bold">
                        ${totalPrice}.00
                    </Text>
                </View>

                <TouchableOpacity
                    onPress={() => {
                        addItem({
                            id: Date.now().toString(),
                            name: name ?? "Pastel personalizado",
                            size,
                            flavor,
                            filling,
                            topping,
                            price: totalPrice,
                            quantity: 1,
                        });

                        router.push("/cart");
                    }}
                    className="bg-amy-morado py-4 rounded-2xl"
                >
                    <Text className="text-white text-center font-bold text-lg">
                        Agregar al carrito
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
