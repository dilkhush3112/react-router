import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { RouterProvider, createBrowserRouter, createRoutesFromElements } from
 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About'
import Contact from './components/contact/Contact.jsx'
import User from './components/User/User.jsx'
import Github from './components/Github/Github.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Home />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "user/userid",
        element: <User />
      },
      {
        path: "github",
        element: <Github />
      }
    ]
  }
])                                    
                  //or   

/*const Router = createBrowserRouter(
  createRoutesFromElements(
    <Router path='/' element={<Layout />}>
        <Router path='' element={<Home />} />
        <Router path='about' element={<About />} />
        <Router path='contact' element={<Contact />} />
    </Router>
  )
)   */

ReactDOM. createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
