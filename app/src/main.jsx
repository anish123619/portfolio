import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Your stylesheet uses this class to switch on the scroll animations
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);