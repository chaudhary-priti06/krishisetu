import { useState } from "react";

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleLogin = async () => {

    if (!formData.email || !formData.password) {

      alert("Please fill all fields");
      return;

    }

    try {

      const response = await fetch(
        "https://krishisetu-backend-o2q2.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.success) {

        localStorage.setItem(
          "token",
          "krishisetu-user"
        );

        alert("Login Successful");

        window.location.href = "/dashboard";

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Server Error");

    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#04130d,#0b2d1f,#14532d)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          padding: "40px",
          borderRadius: "24px",
          background: "rgba(255,255,255,0.08)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Welcome Back 🌱
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#d1fae5",
            marginBottom: "30px",
          }}
        >
          Login to KrishiSetu
        </p>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "20px",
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
          Login
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  marginTop: "15px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
  boxSizing: "border-box",
  background: "rgba(255,255,255,0.12)",
  color: "white",
  fontSize: "15px",
};

export default Login;