import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import App from './app'

createRoot(document.getElementById('app')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
