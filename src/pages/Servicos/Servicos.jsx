import React from "react";
import "./Servicos.css";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

// Imagens dos serviços
import implante from "../../assets/program-10.png";
import ortodontia from "../../assets/program-11.png";
import protese from "../../assets/program-12.png";
import clinico from "../../assets/program-13.png";
import odontopediatria from "../../assets/program-14.png";
import periodontia from "../../assets/program-15.png";
import dentistica from "../../assets/program-16.png";
import cirurgia from "../../assets/program-17.png";
import endodontia from "../../assets/program-19.png";
import facetas from "../../assets/program-20.png";

const Servicos = () => {
  const navigate = useNavigate();

  const handleVoltar = () => {
    navigate(-1); // Volta pra página anterior
  };

  const servicos = [
    {
      nome: "Implantes Dentários",
      imagem: implante,
      descricao:
        "Os implantes dentários são estruturas de titânio colocadas no osso maxilar ou mandibular para substituir as raízes dos dentes perdidos. Esse tratamento oferece uma solução duradoura, restaurando a função mastigatória e a estética do sorriso. É indicado para pacientes que perderam um ou mais dentes e desejam uma alternativa fixa às próteses removíveis.",
    },
    {
      nome: "Ortodontia",
      imagem: ortodontia,
      descricao:
        "A ortodontia corrige o posicionamento dos dentes e dos ossos maxilares, promovendo uma mordida adequada e um sorriso harmonioso. Além do aspecto estético, o tratamento ortodôntico melhora a mastigação, a fala e a higiene bucal. Trabalhamos com aparelhos fixos, alinhadores invisíveis e técnicas modernas.",
    },
    {
      nome: "Prótese Dentária",
      imagem: protese,
      descricao:
        "As próteses dentárias devolvem a função e a estética dos dentes perdidos, seja com modelos fixos, removíveis ou sobre implantes. Elas ajudam a restaurar a fala, a mastigação e a confiança do paciente, proporcionando um sorriso natural e equilibrado.",
    },
    {
      nome: "Clínico Geral",
      imagem: clinico,
      descricao:
        "O clínico geral é o profissional responsável pela manutenção da saúde bucal, realizando limpezas, restaurações e avaliações preventivas. Ele é o primeiro passo para identificar possíveis problemas e encaminhar o paciente para tratamentos especializados quando necessário.",
    },
    {
      nome: "Odontopediatria",
      imagem: odontopediatria,
      descricao:
        "A odontopediatria é voltada para o atendimento infantil, promovendo um ambiente acolhedor e educativo. O objetivo é garantir que as crianças cresçam com bons hábitos de higiene bucal e um sorriso saudável, evitando traumas e medos comuns de consultórios odontológicos.",
    },
    {
      nome: "Periodontia",
      imagem: periodontia,
      descricao:
        "A periodontia trata e previne doenças gengivais que afetam o tecido de suporte dos dentes. O tratamento é essencial para evitar a perda dentária e manter a saúde da gengiva, além de contribuir para um hálito fresco e um sorriso saudável.",
    },
    {
      nome: "Dentística",
      imagem: dentistica,
      descricao:
        "A dentística é a área voltada à estética dental, realizando restaurações, clareamentos e correções que devolvem beleza e harmonia ao sorriso. Utilizamos materiais modernos que imitam perfeitamente a cor e o brilho natural dos dentes.",
    },
    {
      nome: "Cirurgia",
      imagem: cirurgia,
      descricao:
        "A cirurgia bucomaxilofacial envolve procedimentos como extrações, enxertos e correções estruturais. São realizadas com técnicas seguras e minimamente invasivas, garantindo conforto e recuperação rápida ao paciente.",
    },
    {
      nome: "Endodontia",
      imagem: endodontia,
      descricao:
        "A endodontia, conhecida como tratamento de canal, remove infecções da polpa dentária, preservando o dente natural. O tratamento é feito com precisão e cuidado, eliminando a dor e evitando extrações desnecessárias.",
    },
    {
      nome: "Facetas (Lentes de Contato)",
      imagem: facetas,
      descricao:
        "As facetas são lâminas ultrafinas aplicadas sobre os dentes para corrigir imperfeições, como manchas, desalinhamentos ou desgaste. O resultado é um sorriso mais branco, simétrico e natural.",
    },
  ];

  return (
    <div className="servicos-wrapper">
      {/* Navbar personalizada */}
      <nav className="navbar-servicos">
        <div className="navbar-logo">
          <img src={logo} alt="Instituto Fersi" />
          <h1>Nossos Serviços</h1>
        </div>
        <button onClick={handleVoltar} className="btn-voltar">
          ← Voltar
        </button>
      </nav>

      {/* Conteúdo */}
      <div className="conteudo-servicos">
        {servicos.map((servico, index) => (
          <div
            className={`secao-servico ${index % 2 === 0 ? "normal" : "invertido"} ${
              index % 2 === 0 ? "fundo-branco" : "fundo-azul"
            }`}
            key={index}
          >
            <div className="texto-servico">
              <h2>{servico.nome}</h2>
              <p>{servico.descricao}</p>
            </div>
            <div className="imagem-servico">
              <img src={servico.imagem} alt={servico.nome} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Servicos;
