import { createBrowserRouter } from "react-router-dom";
import { Home } from "../pages/Home";
import { History } from "../pages/History";
import { Settings } from "../pages/Settings";
import Layout from "../components/Layout";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/history", element: <History /> },
      { path: "/settings", element: <Settings /> },
    ],
  },
]);
