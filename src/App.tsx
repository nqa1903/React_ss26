import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './routers/router'

export default function App() {
  return (
    <div>
        <RouterProvider router={router}>
          
        </RouterProvider>
    </div>
  )
}
