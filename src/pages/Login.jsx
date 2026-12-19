import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const navigate = useNavigate();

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("shopease-user"));

    if (
      !savedUser ||
      savedUser.email !== formData.email ||
      savedUser.password !== formData.password
    ) {
      alert("Invalid email or password. Please try again.");
      return;
    }

    onLogin(savedUser);
    alert("Login successful!");
    navigate("/");
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-heading">
          <span>WELCOME BACK</span>
          <h1>Sign In</h1>
          <p>Continue your curated shopping experience.</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-submit">
            Sign In
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Create Account</Link>
        </p>

        <Link to="/" className="auth-back">
          ← Back to Shop
        </Link>
      </div>
    </div>
  );
}

export default Login;