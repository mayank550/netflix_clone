import React from 'react'
import Browse from './Browse'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Login from './Login'



const Body = () => {
    const router = createBrowserRouter([
    {
        path: "/",
        element: <Login/>
    },
    {
        path: "/browse",
        element: <Browse/>
    }

])
  return (
    <div>
   
    <RouterProvider router={router}/>
    </div>
  )
}

export default Body