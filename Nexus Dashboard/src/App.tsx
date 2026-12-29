import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Customers from "./pages/Customers";
import Settings from "./pages/Settings";
import { ToastProvider } from "./components/ui/Toast";

// Sve stranice su unutar jednog layout-a i dele isti toast sistem.
function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout/>}>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="/products" element={<Products/>}/>
            <Route path="/orders" element={<Orders/>}/>
            <Route path="/customers" element={<Customers/>}/>
            <Route path="/settings" element={<Settings/>}/>
            <Route path="*" element={<Navigate to="/" replace/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
export default App;
