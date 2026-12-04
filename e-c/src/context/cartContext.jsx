import axios from "axios";
import { createContext, useState } from "react";

export let CartContext = createContext();

export default function CartContextProvider(props) {
  const [cartCount, setCartCount] = useState(0);
  const [cartId, setCartId] = useState(null);

  const headers = {
    token: localStorage.getItem("userToken")
  };

  function addToCart(productId) {
    return axios
      .post(
        "https://ecommerce.routemisr.com/api/v1/cart",
        { productId },
        { headers }
      )
      .then((res) => {
        setCartCount(res?.data?.numOfCartItems ?? 0);
        setCartId(res?.data?.cartId ?? res?.data?.data?._id ?? null);
        return res;
      })
      .catch((err) => err);
  }

  function getLoggedUserCart() {
    return axios
      .get("https://ecommerce.routemisr.com/api/v1/cart", { headers })
      .then((res) => {
        setCartCount(res?.data?.numOfCartItems ?? 0);
        setCartId(res?.data?.cartId ?? res?.data?.data?._id ?? null);
        return res;
      })
      .catch((err) => err);
  }

  function updateCartItemCount(productId, count) {
    return axios
      .put(
        `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
        { count },
        { headers }
      )
      .then((res) => {
        setCartCount(res?.data?.numOfCartItems ?? 0);
        return res;
      })
      .catch((err) => err);
  }

  function deleteProductFromCart(productId) {
    return axios
      .delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`, {
        headers
      })
      .then((res) => {
        setCartCount(res?.data?.numOfCartItems ?? 0);
        return res;
      })
      .catch((err) => err);
  }

  function clearCart() {
    return axios
      .delete("https://ecommerce.routemisr.com/api/v1/cart", { headers })
      .then((res) => {
        setCartCount(0);
        setCartId(null);
        return res;
      })
      .catch((err) => err);
  }

  return (
    <CartContext.Provider
      value={{
        cartCount,
        setCartCount,
        cartId,
        setCartId,
        addToCart,
        getLoggedUserCart,
        updateCartItemCount,
        deleteProductFromCart,
        clearCart
      }}
    >
      {props.children}
    </CartContext.Provider>
  );
}