import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const LoginForm = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      handleSubmit();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.email) {
      newErrors.email = "E-posta adresi gereklidir";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Geçerli bir e-posta adresi giriniz";
    }
    if (!form.password) {
      newErrors.password = "Şifre gereklidir";
    } else if (form.password.length < 1) {
      newErrors.password = "Şifre en az 1 karakter olmalıdır";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setLoading(true);
    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.token;
      localStorage.setItem("token", token);
      alert("Giriş başarılı! Yönlendiriliyorsunuz...");
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data || "Giriş başarısız.";
      setErrors({ general: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style jsx>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 20px 20px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }
        .login-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 420px;
        }
        .logo-section {
          text-align: center;
          margin-bottom: 32px;
        }
        .logo-section a {
          font-size: 1.8rem;
          font-weight: 700;
          text-decoration: none;
          color: #059669;
        }
        .welcome-text {
          color: #6b7280;
          font-size: 1rem;
        }
        .form-group {
          width: 100%;
          margin-bottom: 24px;
        }
        .form-input {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          background: #f9fafb;
          box-sizing: border-box;
          display: block;
        }
        .submit-button {
          width: 100%;
          padding: 16px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .form-footer {
          text-align: center;
          margin-top: 24px;
        }
        .register-link {
          color: #10b981;
          text-decoration: none;
        }

        /* 🎯 RESPONSIVE MEDIA QUERIES */
        @media (max-width: 768px) {
          .login-card {
            padding: 28px;
          }
          .logo-section a {
            font-size: 1.5rem;
          }
          .form-input {
            font-size: 0.95rem;
            padding: 12px 14px;
          }
          .submit-button {
            font-size: 1rem;
            padding: 14px;
          }
        }

        @media (max-width: 480px) {
          .login-container {
            padding: 40px 12px 20px;
          }
          .login-card {
            padding: 24px;
          }
          .logo-section a {
            font-size: 1.3rem;
          }
          .welcome-text {
            font-size: 0.9rem;
          }
          .submit-button {
            font-size: 0.95rem;
          }
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">
          <div className="logo-section">
            <Link to="/">🍃 GreenMeter</Link>
            <p className="welcome-text">Sürdürülebilir geleceğe hoş geldiniz</p>
          </div>

          {errors.general && <div style={{ color: "red", marginBottom: 10 }}>{errors.general}</div>}

          <div className="form-group">
            <input
              name="email"
              type="email"
              className="form-input"
              placeholder="E-posta"
              value={form.email}
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <input
              name="password"
              type="password"
              className="form-input"
              placeholder="Şifre"
              value={form.password}
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
          </div>

          <button className="submit-button" disabled={loading} onClick={handleSubmit}>
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>

          <div className="form-footer">
            <p>
              Hesabınız yok mu?{" "}
              <Link to="/register" className="register-link">
                Kayıt Ol
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
