// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ✅ Add this
import App from './App';
import './index.css'; // or your Tailwind styles

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>     {/* ✅ Wrap App in router context */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
