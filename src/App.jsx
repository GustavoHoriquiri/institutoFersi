import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// IMPORTS CORRIGIDOS
import Home from "./pages/home.jsx";
import Servicos from "./pages/Servicos/Servicos.jsx";
import Dashboard from "./pages/dashboard/dashboard.jsx";
import Admin from "./pages/Admin/Admin.jsx";

import WhatsAppButton from "./Component/WhatsAppButton/WhatsAppButton.jsx";
import ScrollToTop from "./Component/utils/ScrollToTop.jsx";
import PrivateRoute from "./Component/utils/PrivateRoute.jsx";

function App() {
  const location = useLocation();
  const hideWhats = ["/dashboard", "/admin", "/login", "/cadastro"].includes(
    location.pathname
  );

  // AOS (animações)
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
      offset: 80,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      {/* Scroll para o topo */}
      <ScrollToTop />

      {/* ROTAS */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicos" element={<Servicos />} />

        {/* 🔒 Área do cliente */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute allowedRoles={["user", "admin"]}>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* 🔒 Área do administrador */}
        <Route
          path="/admin"
          element={
            <PrivateRoute allowedRoles={["admin"]}>
              <Admin />
            </PrivateRoute>
          }
        />
      </Routes>

      {!hideWhats && <WhatsAppButton />}
    </>
  );
}

export default App;
