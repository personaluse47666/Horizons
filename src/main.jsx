import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import LegalPage, { getLegalPage } from './LegalPage.jsx';
import './index.css';
import { Toaster } from './components/ui/toaster';

const legalPage = getLegalPage(window.location.pathname);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {legalPage ? <LegalPage page={legalPage} /> : <App />}
    <Toaster />
  </React.StrictMode>,
);