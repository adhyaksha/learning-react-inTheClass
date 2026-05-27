import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserContext from './Context/UseContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <UserContext.Provider value="linus!">
    <App />
    </UserContext.Provider>

  </StrictMode>,
)
