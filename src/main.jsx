import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Layout from './Layout'
import {
    Route,
    RouterProvider,
    createBrowserRouter,
    createRoutesFromElements,
  } from 'react-router-dom'

import Home from "./pages/Home"
import About from "./pages/About"
import Events from "./pages/Events"
import Contact from './pages/Contact'
import Calendar from './pages/Calendar'
import Cellgroup from './pages/Cellgroups'
import Weekly from './pages/Weekly'

const router = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<Layout />}>
            <Route path="" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/cellgroups" element={<Cellgroup />} />
            <Route path='/weekly' element= {<Weekly />} />

        </Route>
    )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
