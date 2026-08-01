import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import './index.css'
import ScrollToTop from './components/common/ScrollToTop.jsx'
import ScrollToTopButton from './components/common/ScrollToTopButton.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
      <ScrollToTop />
       <ScrollToTopButton />
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>,
)