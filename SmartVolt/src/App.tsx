import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routers/router";
import { MainLayout } from "./components";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

