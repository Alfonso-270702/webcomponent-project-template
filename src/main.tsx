import React from 'react';
import ReactDOM from 'react-dom/client';
import reactToWebComponent from 'react-to-webcomponent';
import App from './App.tsx';
import './index.css';

// Convert React component to Web Component
const WebComponentApp = reactToWebComponent(App, React, ReactDOM);

// Register the custom element
customElements.define('my-web-component', WebComponentApp);
