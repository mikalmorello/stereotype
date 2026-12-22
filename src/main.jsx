import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { routes } from './App.jsx'
import './index.scss'

// A data router, which page transitions need.
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
