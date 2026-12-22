import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

import { colors, images } from './constant.jsx'

for (const [name, value] of Object.entries(colors)) {
  document.documentElement.style.setProperty('--' + name, value)
}
document.querySelector('link[rel="icon"]').href = images.tinyProfile

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
