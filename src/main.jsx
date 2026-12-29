// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// // we created the context AppDataprovider so using it
// import { AppDataProvider } from './context/AppDataContext.jsx'

// // AOS
// import AOS from "aos";
// import "aos/dist/aos.css";

// // Initialize AOS once
// AOS.init({
//   duration: 1000,
//   delay: 200,
//   offset: 100,
//   easing: "ease-in-out",
//   once: true,
//   mirror: false,
//   anchorPlacement: "top-bottom",
// });


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <AppDataProvider >
//       <App />
//     </AppDataProvider>
//   </StrictMode>,
// )


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// i18next — must be imported before anything renders
import './i18n.js'

// Context (will now call useTranslation internally)
import { AppDataProvider } from './context/AppDataContext.jsx'

// AOS
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  duration: 1000,
  delay: 200,
  offset: 100,
  easing: "ease-in-out",
  once: true,
  mirror: false,
  anchorPlacement: "top-bottom",
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppDataProvider>
      <App />
    </AppDataProvider>
  </StrictMode>,
)