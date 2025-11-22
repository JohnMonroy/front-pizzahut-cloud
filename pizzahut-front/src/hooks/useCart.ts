import { useState } from "react";

export function useCart() {
  const [cart, setCart] = useState<any[]>([]);

  function addToCart(pizza: any) {
    setCart((prev) => [...prev, pizza]);
  }

  return { cart, addToCart };
}
