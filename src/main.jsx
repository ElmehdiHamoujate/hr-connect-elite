import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// Point d'entrée de l'application, rendu du composant App dans le DOM
createRoot(document.getElementById('root')).render(
  // StrictMode pour détecter les problèmes potentiel dans l'application
  <StrictMode>
    <App />
  </StrictMode>,
)
