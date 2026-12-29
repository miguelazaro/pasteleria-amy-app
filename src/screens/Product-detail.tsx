import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function ProductDetailScreen() {
    const { name, price, rating, img } = useLocalSearchParams<{
        name: string;
        price: string;
        rating: string;
        img: string;
    }>();

    const [qty, setQty] = useState(1);

    return (
        <View className="flex-1 bg-[#fff7ed]">
            {/* IMAGEN */}
            <View className="relative">
                <Image
                    source={{ uri: img }}
                    className="w-full h-80"
                    resizeMode="cover"
                />

                {/* BOTÓN REGRESAR */}
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="absolute top-12 left-5 bg-white p-3 rounded-full shadow"
                >
                    <Feather name="arrow-left" size={22} color="#333" />
                </TouchableOpacity>
            </View>

            {/* INFORMACIÓN */}
            <ScrollView className="-mt-6 bg-white rounded-t-3xl px-6 pt-6">
                <Text className="text-2xl font-bold text-gray-800">
                    {name}
                </Text>

                <View className="flex-row items-center mt-2">
                    <Text className="text-yellow-500 text-sm">
                        ⭐ {rating}
                    </Text>
                </View>

                <Text className="text-amy-morado text-2xl font-bold mt-3">
                    {price}
                </Text>

                {/* DESCRIPCIÓN */}
                <Text className="text-gray-600 mt-4 leading-6">
                    Pastel artesanal elaborado con ingredientes de alta calidad,
                    ideal para celebraciones y momentos especiales. Textura suave,
                    sabor delicioso y una presentación increíble.
                </Text>

                {/* CANTIDAD */}
                <View className="flex-row items-center justify-between mt-6">
                    <Text className="font-semibold text-gray-800">
                        Cantidad
                    </Text>

                    <View className="flex-row items-center">
                        <TouchableOpacity
                            onPress={() => qty > 1 && setQty(qty - 1)}
                            className="bg-gray-100 px-4 py-2 rounded-xl"
                        >
                            <Text className="text-xl">−</Text>
                        </TouchableOpacity>

                        <Text className="mx-4 text-lg font-semibold">
                            {qty}
                        </Text>

                        <TouchableOpacity
                            onPress={() => setQty(qty + 1)}
                            className="bg-gray-100 px-4 py-2 rounded-xl"
                        >
                            <Text className="text-xl">+</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* BOTÓN PERSONALIZAR */}
                <TouchableOpacity
                    onPress={() =>
                        router.push({
                            pathname: "/(screens)/cake-config",
                            params: { name },
                        })
                    }
                    className="bg-white border border-amy-morado py-4 rounded-2xl mt-8"
                >
                    <Text className="text-amy-morado text-center font-bold text-lg">
                        Personalizar pastel
                    </Text>
                </TouchableOpacity>

                {/* BOTÓN AGREGAR AL CARRITO */}
                <TouchableOpacity className="bg-amy-morado py-4 rounded-2xl mt-4 mb-10">
                    <Text className="text-white text-center font-bold text-lg">
                        Agregar al carrito
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}
