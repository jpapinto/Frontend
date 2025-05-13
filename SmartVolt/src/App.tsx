import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routers/router";
import { MainLayout } from "./components";

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold">Welcome to SmartVolt</h1>
        </div>
      </MainLayout>
      <AppRoutes />
    </BrowserRouter>
  );
}

