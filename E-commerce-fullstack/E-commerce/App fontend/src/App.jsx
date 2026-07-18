import NavigationBar from "./components/navbar";
import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import EcommercePage from "./pages/Home/Home"
import Cart from "./pages/cart/Cart";
import { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";
import Contact from "./pages/contact/Contact";
import Products from "./pages/products/Products";
import ProductDetails from "./pages/products/ProdutDetails";
import ProtectedAdmin from "./components/ProtectedAdmin";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminHome from "./pages/admin/AdminHome";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";



function App() {
  const { isLoggedIn } = useSelector((state) => state.user);



  return (
    <>
      <div className="app-container">
        <NavigationBar />
        <Toaster />
        <main className="main-container">
          <Routes>
            <Route path="/" element={<EcommercePage />} />
            {!isLoggedIn && (
              <>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
              </>
            )}
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />

            <Route path="/cart" element={<Cart />} />

            <Route
              path="/admin"
              element={
                <ProtectedAdmin>
                  <AdminLayout />
                </ProtectedAdmin>
              }
            >
              <Route index element={<AdminHome />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
            </Route>

          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;
