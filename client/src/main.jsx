import React from 'react';
import ReactDOM from 'react-dom/client';
import { App as AntApp } from 'antd';
import dayjs from 'dayjs';
import 'dayjs/locale/es';
import App from './App.jsx';
import { SesionProvider } from './context/SesionContext.jsx';
import { TemaProvider } from './context/TemaContext.jsx';
import './index.css';

dayjs.locale('es');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TemaProvider>
      <AntApp>
        <SesionProvider>
          <App />
        </SesionProvider>
      </AntApp>
    </TemaProvider>
  </React.StrictMode>,
);