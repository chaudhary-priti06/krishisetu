import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();

  const API =
    "https://krishisetu-backend-o2q2.onrender.com";

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    quantity: "",
    location: "",
    image: "",
  });

  const [products, setProducts] = useState([]);

  const fallbackImage =
    "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=1200&auto=format&fit=crop";

  const demoProducts = [
    {
      name: "Tomatoes",
      price: "32",
      quantity: "50kg",
      location: "Mumbai",
      image:
        "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Potatoes",
      price: "20",
      quantity: "40kg",
      location: "Bhopal",
      image:
        "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Onions",
      price: "28",
      quantity: "35kg",
      location: "Nashik",
      image:
        "https://images.unsplash.com/photo-1508747703725-719777637510?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Carrots",
      price: "45",
      quantity: "25kg",
      location: "Pune",
      image:
        "https://images.unsplash.com/photo-1447175008436-170170753d52?q=80&w=1200&auto=format&fit=crop",
    },

    {
      name: "Cabbage",
      price: "18",
      quantity: "60kg",
      location: "Indore",
      image:
        "https://images.unsplash.com/photo-1611105637889-3afd7295bdbf?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async () => {
    if (
      !formData.name ||
      !formData.price ||
      !formData.quantity ||
      !formData.location
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch(
        `${API}/api/products/add`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            ...formData,
            image:
              formData.image.trim() ||
              fallbackImage,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Product Added Successfully");

        fetchProducts();

        setFormData({
          name: "",
          price: "",
          quantity: "",
          location: "",
          image: "",
        });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);

      alert("Failed To Add Product");
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `${API}/api/products/delete/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        fetchProducts();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleAddDemoProducts = async () => {
    try {
      for (const product of demoProducts) {
        await fetch(
          `${API}/api/products/add`,
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify(product),
          }
        );
      }

      fetchProducts();

      alert("5 Demo Products Added");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#04130d,#0b2d1f,#14532d)",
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
            fontSize: "52px",
          }}
        >
          Farmer Dashboard 🌾
        </h1>

        <p
          style={{
            color: "#d1fae5",
            marginTop: "10px",
            fontSize: "18px",
          }}
        >
          Add and manage your farm products
        </p>

        <button
          onClick={handleAddDemoProducts}
          style={{
            marginTop: "25px",
            padding: "14px 24px",
            borderRadius: "14px",
            border: "none",
            background:
              "linear-gradient(to right,#f59e0b,#d97706)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          Add 5 Demo Products
        </button>

        <div
          style={{
            marginTop: "40px",
            background:
              "rgba(255,255,255,0.08)",
            padding: "30px",
            borderRadius: "24px",
            maxWidth: "550px",
            border:
              "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2>Add Product</h2>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            onClick={handleAddProduct}
            style={{
              width: "100%",
              padding: "15px",
              marginTop: "22px",
              borderRadius: "14px",
              border: "none",
              background:
                "linear-gradient(to right,#22c55e,#16a34a)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Add Product
          </button>
        </div>

        <div
          style={{
            marginTop: "70px",
          }}
        >
          <h2
            style={{
              marginBottom: "30px",
              fontSize: "38px",
            }}
          >
            My Products
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(280px,1fr))",
              gap: "25px",
            }}
          >
            {products.map((product) => (
              <div
                key={product._id}
                style={{
                  background:
                    "rgba(255,255,255,0.08)",
                  padding: "20px",
                  borderRadius: "22px",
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
                    height: "220px",
                    objectFit: "cover",
                    borderRadius: "16px",
                    marginBottom: "18px",
                  }}
                />

                <h2>{product.name}</h2>

                <p>
                  💰 Price: ₹{product.price}
                </p>

                <p>
                  📦 Quantity:{" "}
                  {product.quantity}
                </p>

                <p>
                  📍 Location:{" "}
                  {product.location}
                </p>

                <button
                  onClick={() =>
                    handleDelete(
                      product._id
                    )
                  }
                  style={{
                    width: "100%",
                    padding: "12px",
                    marginTop: "20px",
                    borderRadius: "12px",
                    border: "none",
                    background: "#ef4444",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  Delete Product
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginTop: "15px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
  boxSizing: "border-box",
  background:
    "rgba(255,255,255,0.12)",
  color: "white",
  fontSize: "15px",
};

export default Dashboard;