import Login from "../auth/login";
import Signup from "../auth/signup";
import Layout from "../layout/Layout";
import Home from "../pages/home/Home";
import Dashboard from "../pages/dashboard/Dashboard";

import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
    ],
  },
]);

export default router;