import './index.css';
import React from 'react';
import { createRoot } from 'react-dom/client';  // Correct import for React 18
import App from './App';

const container = document.getElementById("root");

if (container) {
  const root = createRoot(container);  // Create the root
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
