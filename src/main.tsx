import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ThemeProvider } from './context/themeContext.tsx'
import { LanguageProvider } from './context/languageContext.tsx'
import { StrictMode } from 'react'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
)
