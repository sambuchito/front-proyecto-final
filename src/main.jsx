import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { SkinProvider } from "./context/SkinProvider";
import { AuthProvider } from './context/AuthContext.jsx';
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SkinProvider>
          <App />
      </SkinProvider>
    </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
