import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions:{
    queries:{
      retry:1,
      staleTime:1000 * 60 *10
    }
  }
})

createRoot(document.getElementById('root')!).render(
  <CookiesProvider>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Toaster position="top-center" reverseOrder={false} />
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </CookiesProvider>
)
