import { createContext, useState } from "react";
import { pizzas } from "../pizzas"; 

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

 
  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);

  
  const addToCart = (pizza) => {
    const foundIndex = cart.findIndex((p) => p.id === pizza.id);
    if (foundIndex >= 0) {
      const newCart = [...cart];
      newCart[foundIndex].count++;
      setCart(newCart);
    } else {
      setCart([...cart, { ...pizza, count: 1 }]);
    }
  };

  
  const increaseCount = (id) => {
    setCart(cart.map((p) => (p.id === id ? { ...p, count: p.count + 1 } : p)));
  };

  const decreaseCount = (id) => {
    setCart(
      cart
        .map((p) => (p.id === id ? { ...p, count: p.count - 1 } : p))
        .filter((p) => p.count > 0)
    );
  };

  return (
    <CartContext.Provider value={{ cart, total, addToCart, increaseCount, decreaseCount }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;