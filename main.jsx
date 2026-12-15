import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// Start the React app inside the root div from index.html.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
