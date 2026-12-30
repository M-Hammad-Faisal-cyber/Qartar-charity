// import React , { useEffect } from 'react'
// import Navbar from './components/common/Navbar';
// import Footer from './components/common/Footer';
// import Home from './pages/Home';
// import Campaigns from './pages/Campaigns';
// import About from './pages/About';
// import Donor from './pages/Donor';
// import Contact from './pages/Contact';
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import { createBrowserRouter, Outlet, RouterProvider, useLocation } from 'react-router-dom';
// import ScrollToTop from './components/common/ScrollToTop';
// import Register from './pages/Register';
// import AOS from 'aos';



// const MainFunction = () => {

//   const { pathname } = useLocation();

//   // Re-scan AOS whenever the route changes
//   useEffect(() => {
//     AOS.refreshHard();
//   }, [pathname]);


//   return (
//     <div>
//       <ScrollToTop />
//       <Navbar />

//       {/* child components render here */}
//       <Outlet />
//       <Footer />

//     </div>
//   )
// }

// const router = createBrowserRouter([
//   {
//     element: <MainFunction />,
//     children: [
//       { path: "/", element: <Home /> },
//       { path: "/campaigns", element: <Campaigns /> },
//       { path: "/about", element: <About /> },
//       { path: "/donor", element: <Donor /> },
//       { path: "/contact", element: <Contact /> },
//       { path: "/login", element: <Login /> },
//       { path: "/register", element: <Register /> }

//     ]
//   },

//   { path: "/dashboard", element: <Dashboard /> }
// ])


// const App = () => {
//   return (<RouterProvider router={router} />)
// }

// export default App





import React, { useEffect } from "react";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Home from "./pages/Home";
import Campaigns from "./pages/Campaigns";
import About from "./pages/About";
import Donor from "./pages/Donor";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import Register from "./pages/Register";
import AOS from "aos";

// Dashboard (NEW imports)
import { DashboardProvider } from "./context/DashboardContext";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import Overview from "./components/dashboard/Overview";
import Donations from "./components/dashboard/Donations";
import Donors from "./components/dashboard/Donors";
import Charities from "./components/dashboard/Charities";
import CampaignsDashboard from "./components/dashboard/Campaigns";
import Authority from "./components/dashboard/Authority";
import Beneficiaries from "./components/dashboard/Beneficiaries";
import Reports from "./components/dashboard/Reports";
import Settings from "./components/dashboard/Settings";

const MainFunction = () => {
    const { pathname } = useLocation();

    // Re-scan AOS whenever the route changes
    useEffect(() => {
        AOS.refreshHard();
    }, [pathname]);

    return (
        <div>
            <ScrollToTop />
            <Navbar />
            {/* child components render here */}
            <Outlet />
            <Footer />
        </div>
    );
};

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
            { path: "/register", element: <Register /> },
        ],
    },

    // Dashboard — nested routes with layout + provider
    {
        path: "/dashboard",
        element: (
            <DashboardProvider>
                <DashboardLayout />
            </DashboardProvider>
        ),
        children: [
            { index: true, element: <Overview /> },
            { path: "overview", element: <Overview /> },
            { path: "donations", element: <Donations /> },
            { path: "donors", element: <Donors /> },
            { path: "charities", element: <Charities /> },
            { path: "campaigns", element: <CampaignsDashboard /> },
            { path: "authority", element: <Authority /> },
            { path: "beneficiaries", element: <Beneficiaries /> },
            { path: "reports", element: <Reports /> },
            { path: "settings", element: <Settings /> },
        ],
    },
]);

const App = () => {
    return <RouterProvider router={router} />;
};

export default App;