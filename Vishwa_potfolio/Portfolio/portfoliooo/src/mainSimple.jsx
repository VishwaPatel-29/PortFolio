import React from 'react';
import ReactDOM from 'react-dom/client';
import AppSimple from './AppSimple.jsx';
import './styles/Landing.css';

console.log('mainSimple.jsx loaded');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppSimple />
  </React.StrictMode>,
);
