import React, { Fragment, useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../../assets/Logo2.png";
import menu_icon from "../../assets/menu-icon.png";
import { Link } from "react-scroll";
import LoginModal from "../login/login";
import { SignUpModal } from "../signup/signup";
import sair from "../../assets/log-out.png";

const Navbar = () => {
  const [sticky, setSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  // 🔹 Controle dos modais
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

  // 🔹 Torna a navbar “fixa” após scroll
  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 120);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ToggleMenu = () => setMobileMenu(!mobileMenu);

  // 🔹 Lê e limpa o token do localStorage
  function readToken() {
    return localStorage.getItem("token") || null;
  }

  function handleClearToken() {
    localStorage.removeItem("token");
    window.location.reload();
  }

  return (
    <Fragment>
      {/* ================================
           🔹 MODAIS LOGIN & CADASTRO
      ================================= */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onSignUp={() => {
          // Fecha login e abre cadastro com leve delay pra animação
          setIsLoginModalOpen(false);
          setTimeout(() => setIsSignUpModalOpen(true), 250);
        }}
      />

      <SignUpModal
        isOpen={isSignUpModalOpen}
        onClose={() => setIsSignUpModalOpen(false)}
        onLogin={() => {
          // Fecha cadastro e abre login com leve delay
          setIsSignUpModalOpen(false);
          setTimeout(() => setIsLoginModalOpen(true), 250);
        }}
      />

      {/* ================================
           🔹 NAVBAR PRINCIPAL
      ================================= */}
      <nav className={`navbar ${sticky ? "dark-nav" : ""}`}>
        <img src={logo} alt="Instituto Fersi Odontologia" className="logo" />

        <ul className={mobileMenu ? "open-menu" : ""}>
          <li>
            <Link to="hero" smooth={true} offset={0} duration={500}>
              Home
            </Link>
          </li>
          <li>
            <Link to="programs" smooth={true} offset={-200} duration={500}>
              Serviços
            </Link>
          </li>
          <li>
            <Link to="about" smooth={true} offset={-110} duration={500}>
              Sobre
            </Link>
          </li>
          <li>
            <Link to="campus" smooth={true} offset={-260} duration={500}>
              Galeria
            </Link>
          </li>
          <li>
            <Link to="contact" smooth={true} offset={-260} duration={500}>
              Contato
            </Link>
          </li>

          {/* =============================
               🔹 BOTÕES DE LOGIN / SAIR
          ============================= */}
          {readToken() != null ? (
            <Fragment>
              <li>
                <a href="/dashboard">
                  <button className="btn btn-login">Área do cliente</button>
                </a>
              </li>
              <li>
                <button className="btn btn-login" onClick={handleClearToken}>
                  <img src={sair} alt="Sair" />
                </button>
              </li>
            </Fragment>
          ) : (
            <li>
              <button
                className="btn btn-login"
                onClick={() => setIsLoginModalOpen(true)}
              >
                Já sou cliente
              </button>
            </li>
          )}
        </ul>

        {/* =============================
             🔹 MENU RESPONSIVO (MOBILE)
        ============================= */}
        <img
          src={menu_icon}
          alt="Menu"
          className="menu-icon"
          onClick={ToggleMenu}
        />
      </nav>
    </Fragment>
  );
};

export default Navbar;
