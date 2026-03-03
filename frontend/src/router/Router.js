import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import AdminPanel from "../component/AdminPanel";
import KitobPage from "../helper/Kitoblar";
import Tadbirlarmore from "../helper/Tadbirlarmore";
import Testlar from "../helper/Testlar";
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <App />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "kitobpage", 
          element: <KitobPage />,
        },
        {
          path: "Tadbirlarmore", 
          element: <Tadbirlarmore />,
        },
        {
          path: "testlar", 
          element: <Testlar />,
        },
        {
          path: "AdminPanel", 
          element: <AdminPanel />,
        },
      ],
    },
  ],

);

export default router;
