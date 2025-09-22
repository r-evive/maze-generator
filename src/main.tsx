import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { MazeContextProvider } from './components/MazeContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
	<MazeContextProvider>
    	<App />
	</MazeContextProvider>
  </StrictMode>,
)
