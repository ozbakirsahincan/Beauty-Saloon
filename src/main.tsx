
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { store } from './app/store'
import { Provider } from 'react-redux'

// MSW - Start mock service worker in development
if (import.meta.env.DEV) {
  import('./mocks/server').then(({ startWorker }) => {
    startWorker()
  })
}

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <App />
  </Provider>,
)
