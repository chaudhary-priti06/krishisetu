import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

function Marketplace() {
  const API =
    "https://krishisetu-backend-o2q2.onrender.com";

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const fallbackImage =
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=1200&auto=format&fit=crop";

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        `${API}/api/products`
      );

      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(
    (product) =>
      product.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#03140c,#052e16,#14532d)",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      <Navbar />

      <div
        style={{
          padding: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "55px",
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Marketplace 🛒
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#d1fae5",
            fontSize: "18px",
          }}
        >
          Buy fresh products directly from farmers
        </p>

        <div
          style={{
            maxWidth: "550px",
            margin: "40px auto",
          }}
        >
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            style={{
              width: "100%",
              padding: "18px",
              borderRadius: "16px",
              border: "none",
              outline: "none",
              fontSize: "16px",
              boxSizing: "border-box",
              background:
                "rgba(255,255,255,0.12)",
              color: "white",
            }}
          />
        </div>

        {loading ? (
          <h2
            style={{
              textAlign: "center",
              marginTop: "100px",
            }}
          >
            Loading Products...
          </h2>
        ) : filteredProducts.length === 0 ? (
          <h2
            style={{
              textAlign: "center",
              marginTop: "100px",
              color: "#d1fae5",
            }}
          >
            No Products Found
          </h2>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "30px",
              marginTop: "50px",
            }}
          >
            {filteredProducts.map((product) => (
              <div
                key={product._id}
                style={{
                  background:
                    "rgba(255,255,255,0.08)",
                  borderRadius: "24px",
                  overflow: "hidden",
                  border:
                    "1px solid rgba(255,255,255,0.08)",
                  backdropFilter: "blur(10px)",
                  boxShadow:
                    "0 10px 25px rgba(0,0,0,0.25)",
                }}
              >
                <img
                  src={
                    product.image ||
                    fallbackImage
                  }
                  alt={product.name}
                  onError={(e) => {
                    e.target.src =
                      fallbackImage;
                  }}
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                  }}
                />

                <div
                  style={{
                    padding: "25px",
                  }}
                >
                  <h2
                    style={{
                      marginBottom: "15px",
                    }}
                  >
                    {product.name}
                  </h2>

                  <p
                    style={{
                      color: "#d1fae5",
                    }}
                  >
                    💰 Price: ₹{product.price}
                  </p>

                  <p
                    style={{
                      color: "#d1fae5",
                    }}
                  >
                    📦 Quantity: {product.quantity}
                  </p>

                  <p
                    style={{
                      color: "#d1fae5",
                    }}
                  >
                    📍 Location: {product.location}
                  </p>

                  <button
                    onClick={() =>
                      alert(
                        "Order feature coming soon 🚀"
                      )
                    }
                    style={{
                      width: "100%",
                      marginTop: "20px",
                      padding: "14px",
                      borderRadius: "12px",
                      border: "none",
                      background:
                        "linear-gradient(to right,#22c55e,#16a34a)",
                      color: "white",
                      fontWeight: "bold",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Marketplace;