import { Link, useLocation } from "react-router-dom";

function Navbar() {

  const location = useLocation();

  const handleLogout = () => {

    localStorage.clear();

    window.location.href = "/";

  };

  const navStyle = (path) => ({
    color:
      location.pathname === path
        ? "#86efac"
        : "white",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "16px",
    padding: "10px 16px",
    borderRadius: "10px",
    background:
      location.pathname === path
        ? "rgba(255,255,255,0.08)"
        : "transparent",
    transition: "0.3s",
  });

  return (
    <div
      style={{
        width: "100%",
        padding: "18px 40px",
        background: "rgba(255,255,255,0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxSizing: "border-box",
        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(10px)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <Link
        to="/"
        style={{
          textDecoration: "none",
        }}
      >
        <h2
          style={{
            color: "#86efac",
            margin: 0,
            fontSize: "28px",
          }}
        >
          KrishiSetu 🌱
        </h2>
      </Link>

      <div
        style={{
          display: "flex",
          gap: "14px",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={navStyle("/")}
        >
          Home
        </Link>

        <Link
          to="/dashboard"
          style={navStyle("/dashboard")}
        >
          Dashboard
        </Link>

        <Link
          to="/marketplace"
          style={navStyle("/marketplace")}
        >
          Marketplace
        </Link>

        <button
          onClick={handleLogout}
          style={{
            padding: "12px 20px",
            borderRadius: "12px",
            border: "none",
            background: "#ef4444",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;