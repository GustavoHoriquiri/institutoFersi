import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Home from "./pages/Home.jsx";
import Servicos from "./pages/Servicos/Servicos.jsx";
import Dashboard from "./pages/dashboard/dashboard.jsx";
import Admin from "./pages/admin/admin.jsx"; // 🔹 adiciona página de admin
import WhatsAppButton from "./Component/WhatsAppButton/WhatsAppButton.jsx";
import ScrollToTop from "./Component/utils/ScrollToTop.jsx";
import PrivateRoute from "./Component/utils/PrivateRoute.jsx"; // 🔹 import da proteção

function App() {
  const location = useLocation();
  const hideWhats = ["/dashboard", "/admin", "/login", "/cadastro"].includes(
    location.pathname
  );

  // 🎬 Inicializa o AOS (animação ao rolar)
  useEffect(() => {
    AOS.init({
      duration: 1000, // duração da animação em ms
      once: true, // anima apenas na primeira vez
      easing: "ease-in-out", // movimento suave
      offset: 80, // distância antes de começar o efeito
    });
    AOS.refresh();
  }, []);

  return (
    <>
      {/* 🔝 Faz o scroll voltar ao topo a cada troca de rota */}
      <ScrollToTop />

      {/* Rotas principais */}
      <Routes>
        {/* Página inicial */}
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

      {/* Botão do WhatsApp (oculta em certas rotas) */}
      {!hideWhats && <WhatsAppButton />}
    </>
  );
}

export default App;
