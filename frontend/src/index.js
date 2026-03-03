import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import reportWebVitals from "./reportWebVitals";
import { RouterProvider } from "react-router-dom";
import router from "./router/Router"; // ✅ To‘g‘ri yo‘lni tekshiring

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider   
    future={{
      v7_startTransition: true, // ✅ React Router 7 uchun qo‘shildi
    
  }} router={router} />
  </React.StrictMode>
);

reportWebVitals();
