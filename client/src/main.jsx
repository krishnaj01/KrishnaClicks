import App from './App.jsx'
import './index.css'

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'

import ScrollToTop from './components/ScrollToTop'

import AppContextProvider from './contexts/AppContextProvider.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>
      {/* Honour the OS "reduce motion" setting for every motion animation. */}
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <App />
      </MotionConfig>
    </AppContextProvider>
  </BrowserRouter>
)
