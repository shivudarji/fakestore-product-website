import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.js'
import {  RouterProvider } from 'react-router-dom'
import { router } from './component/Router'
import 'bootstrap/dist/css/bootstrap.min.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* <BrowserRouter> */}
      <RouterProvider router={router} />
    {/* </BrowserRouter> */}
  </StrictMode>,
)
