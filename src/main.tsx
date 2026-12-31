import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./styles/tailwind.css";
import "@fontsource-variable/plus-jakarta-sans";
import { AppRoutes } from "./app/AppRoutes";
import "./styles/home.css";
import "./styles/catalog.css";
import "./styles/history.css";

createRoot(document.getElementById("app")!).render(
  <BrowserRouter>
    <AppRoutes />
  </BrowserRouter>,
);
