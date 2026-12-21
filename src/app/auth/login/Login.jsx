import { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import loginImage from "../../../assets/login 1.jpg";
import { API_BASE_URL, api } from "../../core/services/api";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    if (!form.email || !form.password) {
      setError("❌ Please fill all fields");
      return;
    }

    if (!API_BASE_URL) {
      setError("API is not configured. Set VITE_API_URL in Vercel and redeploy.");
      return;
    }

    try {
      const response = await api.post("/api/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });

      const { token, user } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        })
      );

      setSuccess("✅ Login Successful! Welcome Back");
      setForm({ email: "", password: "" });

      setTimeout(() => {
        if (user.role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else {
          navigate("/user/dashboard", { replace: true });
        }
      }, 1500);
    } catch (err) {
      console.error(err);
      const message = err.response?.data?.message;
      setError(
        message
          ? `❌ ${message}`
          : "Cannot connect to the API. Check that it is running and VITE_API_URL is correct."
      );
      if (message) {
        setTimeout(() => setError(""), 3000);
      }
    }
  };
 const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login", { replace: true });
};

  return (
    <>
      <nav className="auth-navbar">
        <div className="logo">
          <div className="logo-icon">T</div>
          <h2>TaskFlow</h2>
        </div>
        <div className="nav-links">
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>
      <div className="auth-page">
        <div className="auth-container">
          <div className="left-auth">
            <div className="image-content">
              <img src={loginImage} alt="Login" className="auth-image" />
              <h2>Welcome Back</h2>
              <p>Continue managing your tasks and projects efficiently.</p>
            </div>
          </div>
          <div className="right-auth">
            <div className="form-card">
              <div className="logo-center">
                <div className="logo-icon">T</div>
                <h2 className="logo-text">TaskFlow</h2>
              </div>
              <h1>Welcome Back</h1>
              <p className="subtitle">Login to continue</p>
              {error && <div className="error">{error}</div>}
              {success && <div className="success">{success}</div>}
              <form onSubmit={handleSubmit}>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="off"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="off"
                />
                <div className="options">
                  <label className="remember">
                    <input type="checkbox" /> Remember Me
                  </label>
                  <Link to="/forgot-password" className="forgot-link">Forgot Password?</Link>
                </div>
                <button type="submit">Login</button>
              </form>
              <p className="bottom-text">
                Don't have an account? <Link to="/signup">Sign Up</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;