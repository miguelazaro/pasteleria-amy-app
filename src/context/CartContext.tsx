import React, { createContext, ReactNode, useContext, useState } from "react";

export type CartItem = {
    id: string;
    name: string;
    size: string;
    flavor: string;
    filling: string;
    topping: string;
    price: number;
    quantity: number;
};

type Schedule = {
    date: Date;
    slot: string;
};

type CartContextType = {
    items: CartItem[];
    addItem: (item: CartItem) => void;

    deliveryDate: Date | null;
    deliverySlot: string | null;
    setSchedule: (schedule: Schedule) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [deliveryDate, setDeliveryDate] = useState<Date | null>(null);
    const [deliverySlot, setDeliverySlot] = useState<string | null>(null);

    const addItem = (item: CartItem) => {
        setItems((prev) => [...prev, item]);
    };

    const setSchedule = ({ date, slot }: Schedule) => {
        setDeliveryDate(date);
        setDeliverySlot(slot);
    };

    return (
        <CartContext.Provider
            value={{
                items,
                addItem,
                deliveryDate,
                deliverySlot,
                setSchedule,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe usarse dentro de CartProvider");
    }
    return context;
}
