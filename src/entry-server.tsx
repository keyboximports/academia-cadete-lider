import { StrictMode } from 'react'
import { StaticRouter } from 'react-router-dom'
import App from './App'

/** Árbol que scripts/prerender.mjs convierte en HTML al compilar. */
export const page = (path: string) => (
  <StrictMode>
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  </StrictMode>
)
