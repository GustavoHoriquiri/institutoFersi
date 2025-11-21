import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Isso força o scroll no topo e ignora o cache do navegador
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant", // mais direto, sem animação
      });
    }, 0);
  }, [pathname]);

  return null;
}
