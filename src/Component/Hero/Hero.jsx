import React from "react";
import "./Hero.css";
import { useNavigate } from "react-router-dom";

export default function Hero({ onOpenLogin }) {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token) {
      // Se já estiver logado, redireciona conforme a role
      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } else {
      // Se não estiver logado, abre o modal de login
      if (typeof onOpenLogin === "function") {
        onOpenLogin();
      } else {
        console.error("⚠️ onOpenLogin não foi passada corretamente!");
      }
    }
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Cuidar do sorriso é cuidar <br /> da vida!
        </h1>
        <p>
          No Instituto Fersi Odontologia você encontra tecnologia, conhecimento e dedicação
          <br />
          para transformar sua saúde bucal em bem-estar e confiança.
        </p>

        <div className="hero-buttons">
          <div className="hero-card" onClick={handleButtonClick}>
            <h3>Agendar Avaliação</h3>
            <p>Clique aqui para marcar uma nova consulta.</p>
          </div>

          <div className="hero-card" onClick={handleButtonClick}>
            <h3>Histórico de Consultas</h3>
            <p>Veja suas consultas anteriores e resultados.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
