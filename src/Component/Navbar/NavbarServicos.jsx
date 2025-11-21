import React from "react";
import "./NavbarServicos.css";
import logo from "../../assets/Logo2.png";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NavbarServicos = () => {
  const navigate = useNavigate();

  const handleVoltar = () => {
    navigate(-1);
  };

  return (
    <nav className="navbar-servicos">
      <div className="navbar-left">
        <img src={logo} alt="Instituto Fersi" className="navbar-logo" />
        <h1 className="navbar-title">Nossos Serviços</h1>
      </div>

      <button className="btn-voltar" onClick={handleVoltar}>
        <ArrowLeft size={14} /> Voltar
      </button>
    </nav>
  );
};

export default NavbarServicos;
