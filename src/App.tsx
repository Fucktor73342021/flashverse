import { Routes, Route } from "react-router";
import Navigation from "@/components/Navigation";
import HeartCanvas from "@/components/HeartCanvas";
import HomePage from "@/pages/HomePage";
import ProductPage from "@/pages/ProductPage";
import Footer from "@/sections/Footer";
import { useLenis } from "@/hooks/useLenis";

export default function App() {
  useLenis();

  return (
    <>
      <HeartCanvas />
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductPage />} />
      </Routes>
      <Footer />
    </>
  );
}
