import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const Register = () => {
  const initialState = {
    name: "",
    surname: "",
    email: "",
    password: "",
    userType: "",
    institutionName: "",
    institutionType: "",
    phoneNumber: "",
    country: "",
    city: "",
  };

  const [form, setForm] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post("/auth/register", form);
      alert("Kayıt başarılı: " + res.data);
      setForm(initialState);
    } catch (err) {
      alert("Hata: " + (err.response?.data || "Bilinmeyen hata"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style jsx>{`
        .register-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 20px 20px;
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        }

        .register-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          width: 100%;
          max-width: 600px;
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

        .form-row {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .form-group {
          flex: 1 1 100%;
          display: flex;
          flex-direction: column;
          margin-bottom: 16px;
        }

        .form-input,
        .form-select {
          width: 100%;
          padding: 14px 16px;
          border: 2px solid #e5e7eb;
          border-radius: 12px;
          font-size: 1rem;
          background: #f9fafb;
          box-sizing: border-box; /* 👈 EKLENDİ */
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

        .login-link {
          text-align: center;
          margin-top: 24px;
          font-size: 0.95rem;
        }

        .login-link a {
          color: #10b981;
          text-decoration: none;
          font-weight: 600;
        }

        .login-link a:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .register-card {
            padding: 28px;
          }

          .logo-section a {
            font-size: 1.5rem;
          }

          .form-input,
          .form-select {
            font-size: 0.95rem;
            padding: 12px 14px;
          }

          .submit-button {
            font-size: 1rem;
            padding: 14px;
          }
        }

        @media (max-width: 480px) {
          .register-container {
            padding: 40px 12px 20px;
          }

          .register-card {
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

      <div className="register-container">
        <div className="register-card">
          <div className="logo-section">
            <Link to="/">🍃 GreenMeter</Link>
            <p className="welcome-text">Sürdürülebilir geleceğe hoş geldiniz</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  className="form-input"
                  name="name"
                  placeholder="Ad"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  className="form-input"
                  name="surname"
                  placeholder="Soyad"
                  value={form.surname}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="E-posta"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <input
                className="form-input"
                type="password"
                name="password"
                placeholder="Şifre"
                value={form.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <select
                className="form-select"
                name="userType"
                value={form.userType}
                onChange={handleChange}
                required
              >
                <option value="">Kullanıcı tipi seçin</option>
                <option value="bireysel">🏠 Bireysel</option>
                <option value="kurumsal">🏢 Kurumsal</option>
                <option value="universite">🎓 Üniversite</option>
              </select>
            </div>

            {(form.userType === "kurumsal" || form.userType === "universite") && (
              <>
                <div className="form-group">
                  <input
                    className="form-input"
                    name="institutionName"
                    placeholder="Kurum Adı"
                    value={form.institutionName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    className="form-input"
                    name="institutionType"
                    placeholder="Kurum Türü (Özel/Kurumsal Şirket, Devlet Üniversitesi, Vakıf Üniversitesi vb.)"
                    value={form.institutionType}
                    onChange={handleChange}
                    required
                  />
                </div>
              </>
            )}

            <div className="form-row">
              <div className="form-group">
                <input
                  className="form-input"
                  name="phoneNumber"
                  placeholder="Telefon Numarası"
                  value={form.phoneNumber}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  className="form-input"
                  name="country"
                  placeholder="Ülke"
                  value={form.country}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <input
                className="form-input"
                name="city"
                placeholder="Şehir"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <button
              className="submit-button"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Kaydediliyor..." : "Kayıt Ol"}
            </button>
          </form>

          <div className="login-link">
            Zaten hesabınız var mı? <Link to="/login">Giriş Yap</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
