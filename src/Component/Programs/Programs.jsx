import React from "react";
import "./Programs.css";
import { useNavigate } from "react-router-dom";

import program_10 from "../../assets/program-10.png";
import program_11 from "../../assets/program-11.png";
import program_12 from "../../assets/program-12.png";
import program_13 from "../../assets/program-13.png";
import program_14 from "../../assets/program-14.png";
import program_15 from "../../assets/program-15.png";
import program_16 from "../../assets/program-16.png";
import program_17 from "../../assets/program-17.png";
import program_19 from "../../assets/program-19.png";
import program_20 from "../../assets/program-20.png";

const services = [
  { img: program_10, title: "Implantodontia (Implantes)", desc: "Reposição de dentes ausentes por meio de implantes dentários fixos." },
  { img: program_11, title: "Ortodontia", desc: "Correção do posicionamento dos dentes e mordida com aparelhos." },
  { img: program_12, title: "Prótese Dentária", desc: "Recupera a estética e função bucal com próteses fixas ou removíveis." },
  { img: program_13, title: "Clínico Geral", desc: "Avaliação e tratamento de rotina para manter a saúde bucal em dia." },
  { img: program_14, title: "Odontopediatria", desc: "Cuidado especializado para a saúde bucal das crianças." },
  { img: program_15, title: "Periodontia", desc: "Tratamento das gengivas e estruturas de sustentação dos dentes." },
  { img: program_16, title: "Dentística", desc: "Restauração estética e funcional de dentes danificados." },
  { img: program_17, title: "Cirurgia", desc: "Procedimentos cirúrgicos para extrações e correções orais." },
  { img: program_19, title: "Endodontia", desc: "Tratamento de canal para eliminar infecções e salvar o dente." },
  { img: program_20, title: "Facetas (Lentes de Contato)", desc: "Lentes finas aplicadas aos dentes para melhorar o sorriso." },
];

const Programs = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/servicos");
  };

  return (
    <div className="programs">
      {services.map((service, index) => (
        <div className="card" key={index} onClick={handleClick}>
          <img src={service.img} alt={service.title} className="card-img" />
          <div className="card-info">
            <h3>{service.title}</h3>
          </div>
          <div className="card-overlay">
            <p>{service.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Programs;
