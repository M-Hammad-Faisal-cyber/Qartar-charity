import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// we created the context AppDataprovider so using it
import { AppDataProvider } from './context/AppDataContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppDataProvider >
      <App />
    </AppDataProvider>
  </StrictMode>,
)
