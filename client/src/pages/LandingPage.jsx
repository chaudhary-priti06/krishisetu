import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/krishisetulogo.jpeg";

const features = [
  {
    title: "Direct Farmer Marketplace",
    desc: "Farmers can directly sell products to customers without middlemen.",
    icon: "🛒",
  },
  {
    title: "Smart Crop Pricing",
    desc: "AI-based pricing suggestions for better farmer profits.",
    icon: "💰",
  },
  {
    title: "Weather Insights",
    desc: "Live weather updates and alerts for smarter farming decisions.",
    icon: "🌦️",
  },
  {
    title: "Fast Delivery",
    desc: "Quick delivery system connecting farms directly to customers.",
    icon: "🚚",
  },
];

const steps = [
  {
    title: "Farmer Uploads Products",
    icon: "👨‍🌾",
  },
  {
    title: "Customers Browse Products",
    icon: "📱",
  },
  {
    title: "Place Orders",
    icon: "📦",
  },
  {
    title: "Delivery & Payment",
    icon: "💳",
  },
];

function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #04130d 0%, #0b2d1f 40%, #14532d 100%)",
        color: "white",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Navbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 60px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
          }}
        >
          <img
            src={logo}
            alt="KrishiSetu Logo"
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "18px",
              objectFit: "cover",
            }}
          />

          <div>
            <h2
              style={{
                margin: 0,
                fontSize: "30px",
                color: "#86efac",
              }}
            >
              KrishiSetu
            </h2>

            <p
              style={{
                margin: 0,
                color: "#d1fae5",
                fontSize: "14px",
              }}
            >
              Connecting Farmers To Markets
            </p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
          }}
        >
          <Link
            to="/login"
            style={{
              padding: "12px 24px",
              borderRadius: "14px",
              background: "#22c55e",
              color: "white",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={{
              padding: "12px 24px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white",
              textDecoration: "none",
              background: "rgba(255,255,255,0.08)",
            }}
          >
            Register
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          padding: "80px 60px",
          gap: "60px",
        }}
      >
        {/* Left */}
        <div
          style={{
            flex: 1,
            minWidth: "320px",
          }}
        >
          <div
            style={{
              background: "rgba(34,197,94,0.15)",
              display: "inline-block",
              padding: "10px 18px",
              borderRadius: "999px",
              marginBottom: "25px",
              color: "#bbf7d0",
            }}
          >
            🌱 Empowering Farmers Across India
          </div>

          <h1
            style={{
              fontSize: "70px",
              lineHeight: "1.1",
              marginBottom: "25px",
            }}
          >
            Connecting Farmers Directly To Customers
          </h1>

          <p
            style={{
              fontSize: "22px",
              color: "#d1fae5",
              lineHeight: "1.8",
              maxWidth: "650px",
            }}
          >
            KrishiSetu is a smart agriculture marketplace helping farmers sell
            products directly to customers with fair pricing, weather updates,
            crop guidance, and faster delivery.
          </p>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "40px",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/register"
              style={{
                padding: "18px 38px",
                borderRadius: "18px",
                background: "linear-gradient(to right,#22c55e,#16a34a)",
                color: "white",
                textDecoration: "none",
                fontWeight: "bold",
                fontSize: "18px",
              }}
            >
              Start Selling
            </Link>

            <button
              style={{
                padding: "18px 38px",
                borderRadius: "18px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "white",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              Explore Marketplace
            </button>
          </div>
        </div>

        {/* Right Card */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            minWidth: "320px",
          }}
        >
          <div
            style={{
              width: "400px",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "30px",
              padding: "35px",
              boxShadow: "0 20px 45px rgba(0,0,0,0.35)",
            }}
          >
            <h2
              style={{
                marginBottom: "25px",
                fontSize: "30px",
              }}
            >
              Today's Market 📈
            </h2>

            {[
              {
                name: "Tomatoes",
                price: "₹32/kg",
                change: "+12%",
              },
              {
                name: "Potatoes",
                price: "₹24/kg",
                change: "+8%",
              },
              {
                name: "Onions",
                price: "₹28/kg",
                change: "+15%",
              },
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  padding: "20px",
                  borderRadius: "18px",
                  marginBottom: "18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <h3 style={{ margin: 0 }}>{item.name}</h3>

                  <p
                    style={{
                      margin: "5px 0 0",
                      color: "#d1fae5",
                    }}
                  >
                    Market Price
                  </p>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "24px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.price}
                  </div>

                  <div style={{ color: "#86efac" }}>{item.change}</div>
                </div>
              </div>
            ))}

            <div
              style={{
                background: "rgba(34,197,94,0.18)",
                padding: "18px",
                borderRadius: "18px",
                color: "#bbf7d0",
                lineHeight: "1.6",
              }}
            >
              🌱 Farmers are getting better profits with direct selling.
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div
        style={{
          padding: "20px 60px 90px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "44px",
            marginBottom: "50px",
          }}
        >
          Platform Features
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "30px",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: "50px",
                  marginBottom: "20px",
                }}
              >
                {feature.icon}
              </div>

              <h3
                style={{
                  fontSize: "26px",
                  marginBottom: "15px",
                }}
              >
                {feature.title}
              </h3>

              <p
                style={{
                  color: "#d1fae5",
                  lineHeight: "1.7",
                }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div
        style={{
          padding: "0 60px 100px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "44px",
            marginBottom: "50px",
          }}
        >
          How KrishiSetu Works
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "25px",
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255,255,255,0.07)",
                borderRadius: "24px",
                padding: "35px",
                textAlign: "center",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div
                style={{
                  fontSize: "58px",
                  marginBottom: "18px",
                }}
              >
                {step.icon}
              </div>

              <h3
                style={{
                  fontSize: "24px",
                }}
              >
                {step.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;