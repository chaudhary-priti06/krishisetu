import { useState } from "react";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  const handleRegister = async () => {

    if (
      !formData.name ||
      !formData.email ||
      !formData.password
    ) {

      alert("Please fill all fields");
      return;

    }

    try {

      const response = await fetch(
        "https://krishisetu-backend-o2q2.onrender.com/api/auth/register",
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

        alert("Registration Successful");

        window.location.href = "/login";

      } else {

        alert(data.message);

      }

    } catch (error) {

      console.log(error);

      alert("Registration Failed");

    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#04130d,#0b2d1f,#14532d)",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          padding: "40px",
          borderRadius: "24px",
          width: "100%",
          maxWidth: "400px",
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
          Create Account 🌱
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#d1fae5",
            marginBottom: "30px",
          }}
        >
          Join KrishiSetu Today
        </p>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handleRegister}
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
          Register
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

export default Register;