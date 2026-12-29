import { useCart } from "@/src/context/CartContext";
import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function CartScreen() {
  const { items, deliveryDate, deliverySlot } = useCart();

  return (
    <ScrollView className="flex-1 bg-[#fff7ed] px-5 pt-12">
      {/* TÍTULO */}
      <Text className="text-2xl font-bold text-gray-800 mb-6">
        Mi carrito
      </Text>

      {/* AGENDA SELECCIONADA */}
      {deliveryDate && deliverySlot && (
        <View className="bg-white rounded-xl shadow p-4 mb-6">
          <Text className="font-bold text-gray-800 mb-1">
            Entrega programada
          </Text>
          <Text className="text-gray-600">
            Fecha:{" "}
            {deliveryDate.toLocaleDateString("es-MX", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </Text>
          <Text className="text-gray-600">
            Horario: {deliverySlot}
          </Text>
        </View>
      )}

      {/* LISTA DE PRODUCTOS */}
      {items.length === 0 ? (
        <Text className="text-gray-600">
          Tu carrito está vacío
        </Text>
      ) : (
        <>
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

          {/* BOTÓN AGENDA */}
          <TouchableOpacity
            onPress={() => router.push("/schedule")}
            className="bg-amy-morado py-4 rounded-2xl mt-6 mb-10"
          >
            <Text className="text-white text-center font-bold text-lg">
              Seleccionar fecha y hora
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );
}
