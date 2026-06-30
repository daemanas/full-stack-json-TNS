import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'  

import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.jsx'
import React from 'react';
import Homepg from './Pages/Homepg.jsx';
import Form from './components/Form.jsx';

const router = createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
      {path:'/', element:<Homepg />}, 
      {path:'/form', element:<Form />},
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* <App /> */}
    <RouterProvider router = {router} />
  </React.StrictMode>,
)
