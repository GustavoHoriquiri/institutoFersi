
import React from "react";
import "./Cards.css";

export function Cards() {
  return (
    <div className="cards-container">
      <div className="card" onClick={() => alert("Agendar avaliação em breve!")}>
        <h3>Agendar Avaliação</h3>
        <p>Clique aqui para marcar uma nova consulta.</p>
      </div>

      <div className="card" onClick={() => alert("Histórico disponível em breve!")}>
        <h3>Histórico de Consultas</h3>
        <p>Veja suas consultas anteriores e resultados.</p>
      </div>
    </div>
  );
}


