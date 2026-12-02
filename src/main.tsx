import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BeffLanding from './BeffLanding'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><BeffLanding /></StrictMode>,
)
