import React, { Suspense, lazy } from "react";
import { StrictMode } from 'react'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store  from '../Storage/Storagedata.js'
import ReactDOM from 'react-dom/client'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'

const Home = lazy(() => import("./pages/Home.jsx"));

const AuthLayout = lazy(() => import("./component/Protector/AuthLayout.jsx"));

const Login = lazy(() => import("./component/Login.jsx"));
const Signup = lazy(() => import("./component/Signup.jsx"));

const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const Leads = lazy(() => import("./pages/Leads.jsx"));
const Campaigns = lazy(() => import("./pages/Campaigns.jsx"));





const router=createBrowserRouter([
  { path:"/",
    element:<App/>,
    children:[
      { index: true, element: <Home /> },
      {
        path:"/Home",
        element:<Home/>,
      },
      {
        path:"/login",
        element:(
          <AuthLayout >
            <Login/>
            </AuthLayout>
        ),
      },
      
      {
        path:"/signup",
        element:(
          
            <Signup/>
          
        ),
      },
      
      {
        path:"/leads",
        element: <Leads/>
      },
      {
        path:"/campaigns",
        element: <Campaigns/>
      },
      {
        path:"/*",
        element: <NotFound/>
      }

    ],
     }
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      
    <RouterProvider router={router}/>
    </Provider>
    
  </StrictMode>,
)
