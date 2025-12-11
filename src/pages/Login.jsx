import '../assets/css/base.css';
import '../assets/css/login.css';
import '../assets/css/socials.css'

import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import SocialIcons from '../components/SocialIcons';
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "", });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/FunFacts";

  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // El login de AuthContext es asíncrono y hace la llamada a la API
      await login(formData);       
       
      // si AuthContext NO navega descomentar esta linea
      navigate(from, { replace: true });

    } catch (err) {
      const errorMessage = err.response?.data?.message || "Usuario o Contraseña inválida.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
  <div className="login-container">
    <div className="login-card">
      <div className="login-header">
        <h2>Log in</h2>
        <p>Welcome stranger</p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        {error && <p className="login-error">{error}</p>}

        <div className="form-input">
          <label htmlFor="email">Email</label>
          <input
            className='form-input'
            type="email"
            id="email"
            name="email"
            placeholder="example@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-input">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="********"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {isLoading ? <p>Loading...</p> : 
          <button type="submit" className="login-button">
            Iniciar Sesión 🚀
          </button>
        }
      </form>
      
      <div className="register-link-section">
            <p>
                ¿Aún no tienes cuenta?
                <Link to="/register" className="register-link">
                    Crea una aquí.
                </Link>
            </p>
        </div>

    </div>
    <SocialIcons />
  </div>
);

}


