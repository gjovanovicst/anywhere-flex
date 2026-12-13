import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@anywhere-ui/flex/anywhere-flex.css';
import '@anywhere-ui/flex/themes/any-blue.css';
import './styles.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
