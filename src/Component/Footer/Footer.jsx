import React from "react";
import "./Footer.css";
import { FaInstagram, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import logo from "../../assets/Logo2.png"; // ✅ Caminho correto da imagem

export default function Footer() {
  return (
    <footer className="footer-premium">
      {/* Barra superior de destaque opcional */}
      <div className="footer-gradient-bar"></div>

      <div className="footer-container">
        {/* COLUNA ESQUERDA */}
        <div className="footer-left">
          <img
            src={logo}
            alt="Logo do Instituto Fersi Odontologia"
            className="footer-logo"
            loading="lazy"
          />

          <h3 className="footer-title">Instituto Fersi Odontologia</h3>

          <div className="footer-icons">
            <a
              href="https://www.instagram.com/institutofersi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Instituto Fersi"
            >
              <FaInstagram />
            </a>

            <a
              href="https://wa.me/5517920031014"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp do Instituto Fersi"
            >
              <FaWhatsapp />
            </a>

            <a
              href="https://maps.google.com/?q=Rua+26,+nº+2271,+Aeroporto,+Barretos+SP"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Localização do Instituto Fersi"
            >
              <FaMapMarkerAlt />
            </a>
          </div>
        </div>

        {/* COLUNA DIREITA */}
        <div className="footer-right">
          <p className="footer-address">
            Rua 26, nº 2271 — Aeroporto, Barretos/SP
          </p>

          <div className="footer-line"></div>

          <p className="footer-copy">
            © 2025 Instituto Fersi Odontologia — Cuidar do sorriso é cuidar da
            vida.
          </p>

          <p className="footer-links">
            <a href="#">Termos de Serviço</a> •{" "}
            <a href="#">Política de Privacidade</a>
          </p>
        </div>
      </div>

      {/* Efeito fade no final */}
      <div className="footer-fade"></div>
    </footer>
  );
}
