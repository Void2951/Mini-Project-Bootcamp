import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // <--- Make sure this line exists and points to ./App.jsx
import './index.css' // (It's fine if you don't have this line)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)