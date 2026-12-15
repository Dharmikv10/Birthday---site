import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';
import './styles/animations.css';
import './styles/envelope.css';
import './styles/intro.css';
import './styles/gallery.css';
import './styles/letter.css';
import './styles/secrets.css';
import './styles/finale.css';
import './styles/music.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
