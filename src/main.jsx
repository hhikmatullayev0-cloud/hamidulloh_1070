import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Login from './pages/Login.jsx'
import Dashboard from "./pages/Dashboard"; 

const PrivateRoute = ({ children }) => {
  const user = localStorage.getItem("mars_user");
  if (!user) {
    return <Navigate to="/login" replace />;
    

  }
  return children;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><Dashboard /></PrivateRoute>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)