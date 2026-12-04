import { BrowserRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout/Layout";
import Home from "./components/Products/Products";
import Products from "./components/Products/Products";
import ProductDetails from "./components/ProductDetails/ProductDetails";
import Carts from "./components/Carts/Carts";
import Checkout from "./components/Checkout/Checkout";
import Brands from "./components/Brands/Brands";
import Allorders from "./components/Allorders/Allorders";
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import Notfound from "./components/Notfound/Notfound";
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes";
import UserContextProvider from "./context/userContext";
import CartContextProvider from "./context/cartContext";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserContextProvider>
        <CartContextProvider>
          <BrowserRouter>
            <Toaster position="top-right" />
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route
                  index
                  element={
                    <ProtectedRoutes>
                      <Home />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="products"
                  element={
                    <ProtectedRoutes>
                      <Products />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="productdetails/:id"
                  element={
                    <ProtectedRoutes>
                      <ProductDetails />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="carts"
                  element={
                    <ProtectedRoutes>
                      <Carts />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="checkout"
                  element={
                    <ProtectedRoutes>
                      <Checkout />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="brands"
                  element={
                    <ProtectedRoutes>
                      <Brands />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="brands/:brandId"
                  element={
                    <ProtectedRoutes>
                      <Brands />
                    </ProtectedRoutes>
                  }
                />
                <Route
                  path="allorders"
                  element={
                    <ProtectedRoutes>
                      <Allorders />
                    </ProtectedRoutes>
                  }
                />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="*" element={<Notfound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </CartContextProvider>
      </UserContextProvider>
    </QueryClientProvider>
  );
}