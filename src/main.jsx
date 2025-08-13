import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import App02 from './App02.jsx'
import App03 from './App03.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <App02 /> */}
    {/* <App03 /> */}
  </StrictMode>,
)
