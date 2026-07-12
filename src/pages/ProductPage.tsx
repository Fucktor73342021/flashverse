import { useParams } from "react-router";
import { getProductById } from "@/data/products";
import ProductPageLayout from "@/components/ProductPageLayout";
import { useEffect } from "react";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 20,
          backgroundColor: "var(--near-black)",
        }}
      >
        <h1
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: 48,
            color: "var(--white)",
          }}
        >
          Product Not Found
        </h1>
        <a
          href="/"
          style={{
            fontFamily: '"Geist", sans-serif',
            fontSize: 14,
            color: "var(--gold)",
            textDecoration: "none",
          }}
        >
          ← Back to Home
        </a>
      </div>
    );
  }

  return <ProductPageLayout product={product} />;
}
