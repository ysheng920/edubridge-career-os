import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { EmployerPortalProvider } from './context/EmployerPortalContext.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <EmployerPortalProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </EmployerPortalProvider>
  </React.StrictMode>
);
