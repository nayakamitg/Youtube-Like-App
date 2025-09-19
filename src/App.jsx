import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './assets/components/UI/Layout'
import Home from './assets/components/Home'
import { Toaster } from 'react-hot-toast'
import Detail from './assets/components/Detail'
import Post from './assets/components/Post'
import Profile from './assets/components/Profile'

function App() {

  const route=createBrowserRouter(
    [
      {
        path:"/",
        element:<Layout/>,
        children:[
          {
            path:"/",
            element:<Home/>
          },
          {
            path:"/post",
            element:<Post/>
          },
          {
            path:"/profile",
            element:<Profile/>
          },
        ]
      },
    {
      path:"/detail/:id",
      element:<Detail/>
    }
    ]
  )

  return (
    <>
    <RouterProvider router={route}/>
     <Toaster
  position="top-center"
  reverseOrder={false}
/>
    </>
  )
}

export default App
