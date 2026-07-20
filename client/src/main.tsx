import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from "@tanstack/react-query"
import store from "../store/store"
import { Provider } from "react-redux"
import App from './App'


const Query_client = new QueryClient();

createRoot(document.getElementById('root')!).render(

  <StrictMode>
      <BrowserRouter>
      <QueryClientProvider client={Query_client}>
      <Provider store={store}>
        <App />
      </Provider>
    </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
