import React from 'react'
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Campaigns from './pages/Campaigns';
import About from './pages/About';
import Donor from './pages/Donor';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router-dom';
import ScrollToTop from './components/common/ScrollToTop';
import Register from './pages/Register';



const MainFunction = () => {
  return (
    <div>
      <ScrollToTop />
      <Navbar />

      {/* child components render here */}
      <Outlet />
      <Footer />

    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <MainFunction />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/campaigns", element: <Campaigns /> },
      { path: "/about", element: <About /> },
      { path: "/donor", element: <Donor /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { path: "/register" , element: <Register />}

    ]
  },

  { path: "/dashboard", element: <Dashboard /> }
])


const App = () => {
  return (<RouterProvider router={router} />)
}

export default App

