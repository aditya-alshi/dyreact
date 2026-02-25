import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Apple from './temp'
import Redo from './Redo'

createRoot(document.getElementById('root')).render(
  <div>

    <App />
    {/* <Redo></Redo> */}
  </div>
    // <Apple></Apple>
  // <StrictMode>
  // </StrictMode>,
)
