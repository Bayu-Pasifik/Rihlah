import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/young-serif';
import '@fontsource-variable/figtree';
import '@fontsource/amiri/400.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/site.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
