import { createContext, useState, useContext, useEffect } from "react";
//import axios from "axios";
import apiClient from '../utils/api';
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

// url base de la API de Node/Express
const API_URL = import.meta.env.VITE_API_BASE_URL + '/auth';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // se usa '!!token' para determinar si está autenticado
  const isAuthenticated = !!token;
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
             setUser(JSON.parse(storedUser));
        }
    }
        setLoading(false);
    }, [token]);

  // 💡 logica de REGISTRO
    const register = async (userData) => {
        try {
            const response = await apiClient.post(`${API_URL}/register`, userData);        
        
        return response.data; 
    } catch (error) {
        // Lanza el error para que Register.jsx lo capture y muestre el mensaje
        throw error; 
    }
    };

  //logica login
  const login = async (credentials) => {
        try {
            // llama al endpoint login (http://localhost:4000/api/auth/login)
            const response = await apiClient.post(`${API_URL}/login`, credentials);
            
            // EL BACKEND DEBE DEVOLVER UN OBJETO CON EL 'token' y posiblemente 'user'
            const { token, user } = response.data;

            setToken(token);

            //localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            
            //setIsAuthenticated(true);
            setUser(user);

            return response.data;
        } catch (error) {
            console.error("Error al iniciar sesión:", error.response?.data?.message || error.message);
            
            throw error; 
        }
    };

//logica cierre de sesion
const logout = () => {
  setToken(null);
  setUser(null);
  navigate('/login');
};

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, loading, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
