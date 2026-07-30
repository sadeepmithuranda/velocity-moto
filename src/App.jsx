import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./api/AuthContext.jsx";
import { ToastProvider } from "./state/ToastContext.jsx";
import { WishlistProvider } from "./state/WishlistContext.jsx";
import { CompareProvider } from "./state/CompareContext.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import CompareBar from "./components/CompareBar.jsx";
import BackToTop from "./components/BackToTop.jsx";
import Landing from "./pages/Landing.jsx";
import Products from "./pages/Products.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Compare from "./pages/Compare.jsx";
import Login from "./pages/Login.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <ToastProvider>
      <WishlistProvider>
        <CompareProvider>
          <AuthProvider>
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/compare" element={<Compare />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin/*" element={<AdminDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <CompareBar />
            <BackToTop />
          </AuthProvider>
        </CompareProvider>
      </WishlistProvider>
    </ToastProvider>
  );
}
