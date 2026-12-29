import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { AccessibilityProvider } from './context/AccessibilityContext'
import { preloadRoute } from './routes'

const root = createRoot(document.getElementById('root')!)

// El blog llega con su HTML escrito: se monta cuando su código ya está.
preloadRoute(window.location.pathname).finally(() => {
  root.render(
    <StrictMode>
      <AccessibilityProvider>
        <App />
      </AccessibilityProvider>
    </StrictMode>,
  )
})
