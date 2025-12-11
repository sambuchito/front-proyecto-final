import '../assets/css/base.css';
import '../assets/css/login.css';
import '../assets/css/socials.css';

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import SocialIcons from '../components/SocialIcons';
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "", 
    email: "", 
    password: "", 
    confirmPassword: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { register } = useAuth();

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

    // --- Validación en Frontend ---
    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      setIsLoading(false);
      return;
    }
    
    // El Backend solo necesita email y password, no confirmPassword
    const { name, email, password } = formData;
    
    try {
      // Llama a la función register del AuthContext, que a su vez llama a la API
      await register({ name, email, password }); 
        
      // Redirigir al usuario
      navigate("/login"); 
      
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Error al registrar el usuario. Revisa tu Backend.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Crear Cuenta</h2>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <p className="login-error">{error}</p>}

          <div className="form-input">
            <label htmlFor="name">Nombre</label>
            <input
              className='form-input'
              type="text"
              id="name"
              name="name"
              placeholder="tu username"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Input de Email */}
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

          {/* Input de Contraseña */}
          <div className="form-input">
            <label htmlFor="password">Contraseña</label>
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
          
          {/* Input de Confirmar Contraseña */}
          <div className="form-input">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="********"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {isLoading ? <p>Cargando...</p> : 
            <button type="submit" className="login-button">
              Registrarse 🚀
            </button>
          }
        </form>
        
        {/* Enlace para volver al Login */}
        <div className="register-link-section">
            <p>
                ¿Ya tienes cuenta? 
                <Link to="/login" className="register-link">
                    Inicia Sesión
                </Link>
            </p>
        </div>
        
      </div>
      <SocialIcons />
    </div>
  );
}