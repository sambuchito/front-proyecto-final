import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// se crea instancia axios
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// request interceptor
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token'); 

        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
            console.log("Axios adjuntando token para:", config.url);
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// response interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            console.error("Token expirado o inválido. Cerrando sesión...");
            // si el token falla se puede forzar el logout aquí
            localStorage.removeItem('token');
            window.location.href = '/login'; 
        }
        return Promise.reject(error);
    }
);


export default apiClient;