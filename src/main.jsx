import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeProvider from './ContextApi/Contextapi.jsx'
import AuthProvider from './ContextApi/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ThemeProvider>
    <AuthProvider>
      <App />
    </AuthProvider>
    </ThemeProvider>
  // </StrictMode>

)
