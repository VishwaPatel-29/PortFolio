import React from 'react';
import ReactDOM from 'react-dom/client';
import AppWorking from './AppWorking.jsx';

console.log('=== LANDING PAGE LOADING ===');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppWorking />
  </React.StrictMode>,
);
