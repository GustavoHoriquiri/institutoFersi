import React, { useEffect, useState } from "react";
import "./dashboard.css";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import api from "../../services/api";
import {
  FaCalendarCheck,
  FaFileMedical,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";
import logo from "../../assets/Logo2.png";

// =========================
// 🔵 MODAL DETALHES CONSULTA
// =========================
function ModalConsulta({ consulta, onClose }) {
  if (!consulta) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ✖
        </button>

        <h2>Detalhes da Consulta</h2>

        <div className="modal-info">
          <p>
            <strong>Data:</strong>{" "}
            {new Date(consulta.DataConsulta).toLocaleDateString()}
          </p>

          <p>
            <strong>Horário:</strong> {consulta.HoraConsulta}
          </p>

          <p>
            <strong>Status:</strong> {consulta.Status}
          </p>

          <p>
            <strong>Dentista:</strong> {consulta.Dentista?.Nome}
          </p>

          <p>
            <strong>Procedimento:</strong>{" "}
            {consulta.Procedimento || "Não informado"}
          </p>

          {consulta.Observacoes && (
            <p>
              <strong>Observações:</strong> {consulta.Observacoes}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [userName, setUserName] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [consultas, setConsultas] = useState([]);
  const [modalConsulta, setModalConsulta] = useState(null);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: "",
    telefone: "",
    dataConsulta: "",
    horario: "",
    observacoes: "",
    procedimento: "",
  });

  const procedimentosLista = [
    "Cirurgia",
    "Clínico Geral",
    "Dentística",
    "Endodontia",
    "Facetas (Lentes de Contato)",
    "Implantes Dentários",
    "Odontopediatria",
    "Ortodontia",
    "Periodontia",
    "Prótese Dentária",
    "Outro",
  ];

  // 🔐 Carregar usuário logado
  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const carregarUsuario = async () => {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/");

      try {
        const res = await api.get("/auth/buscar-usuario", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUserName(res.data.name);
      } catch {
        navigate("/");
      }
    };

    carregarUsuario();
  }, []);

  // 🔵 Carregar histórico ao abrir seção
  useEffect(() => {
    const loadHistorico = async () => {
      if (activeSection !== "historico") return;

      try {
        const token = localStorage.getItem("token");

        const res = await api.get("/api/agenda/minhas-consultas", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setConsultas(res.data.consultas || []);
      } catch (err) {
        console.error("Erro ao carregar histórico:", err);
      }
    };

    loadHistorico();
  }, [activeSection]);

  // Formulário
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // 📌 CORRIGIDO: envia TOKEN para backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await api.post("/api/agenda", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Consulta agendada com sucesso!");

      setForm({
        nome: "",
        telefone: "",
        dataConsulta: "",
        horario: "",
        observacoes: "",
        procedimento: "",
      });
    } catch (err) {
      console.error(err);
      alert("Erro ao agendar consulta.");
    }
  };

  return (
    <div className="dashboard-container">
      {/* Modal */}
      <ModalConsulta
        consulta={modalConsulta}
        onClose={() => setModalConsulta(null)}
      />

      {/* Navbar */}
      <nav className="dashboard-navbar">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Voltar
        </button>

        <div className="navbar-center">
          <img src={logo} alt="Instituto Fersi" className="navbar-logo" />
          <h1>Área do Cliente</h1>
        </div>
      </nav>

      {/* Hero */}
      <section className="dashboard-hero">
        <div className="hero-overlay">
          <h2>Bem-Vindo, {userName || "Cliente"}!</h2>
          <p>Cuidar do seu sorriso é o nosso compromisso.</p>
        </div>
      </section>

      {/* Opções */}
      <div className="dashboard-options">
        <div
          className={`dashboard-card ${
            activeSection === "agendar" ? "active" : ""
          }`}
          onClick={() =>
            setActiveSection(activeSection === "agendar" ? null : "agendar")
          }
        >
          <FaCalendarCheck className="card-icon" />
          <h3>Agendar Consulta</h3>
        </div>

        <div
          className={`dashboard-card ${
            activeSection === "historico" ? "active" : ""
          }`}
          onClick={() =>
            setActiveSection(
              activeSection === "historico" ? null : "historico"
            )
          }
        >
          <FaFileMedical className="card-icon" />
          <h3>Histórico de Consultas</h3>
        </div>
      </div>

      {/* Seção Agendar */}
      {activeSection === "agendar" && (
        <div className="dashboard-section fadeIn">
          <h2>Agendar Consulta</h2>

          <form className="form-agendar" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome completo *</label>
              <input
                type="text"
                name="nome"
                value={form.nome}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Telefone *</label>
              <input
                type="text"
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
              />
            </div>

            <div className="form-row">
              <div>
                <label>Data *</label>
                <input
                  type="date"
                  name="dataConsulta"
                  value={form.dataConsulta}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label>Horário *</label>
                <select
                  name="horario"
                  value={form.horario}
                  onChange={handleChange}
                >
                  <option value="">Selecione</option>
                  {Array.from({ length: 20 }, (_, i) => {
                    const h = 8 + Math.floor(i / 2);
                    const m = i % 2 === 0 ? "00" : "30";
                    return `${String(h).padStart(2, "0")}:${m}`;
                  }).map((hora) => (
                    <option key={hora} value={hora}>
                      {hora}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 🔵 PROCEDIMENTO */}
            <div className="form-group">
              <label>Procedimento *</label>
              <select
                name="procedimento"
                value={form.procedimento}
                onChange={handleChange}
              >
                <option value="">Selecione</option>
                {procedimentosLista.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Observações</label>
              <textarea
                name="observacoes"
                value={form.observacoes}
                onChange={handleChange}
              ></textarea>
            </div>

            <button type="submit">Confirmar Agendamento</button>
          </form>
        </div>
      )}

      {/* Seção Histórico */}
      {activeSection === "historico" && (
        <div className="dashboard-section fadeIn">
          <h2>Histórico de Consultas</h2>

          {consultas.length === 0 ? (
            <p>Você ainda não possui consultas.</p>
          ) : (
            <div className="historico-lista">
              {consultas.map((c) => (
                <div
                  key={c.ConsultaID}
                  className="historico-item"
                  onClick={() => setModalConsulta(c)}
                >
                  <div className="historico-icon">
                    <FaCalendarCheck />
                  </div>

                  <div className="historico-content">
                    <h4>
                      {new Date(c.DataConsulta).toLocaleDateString()} —{" "}
                      {c.HoraConsulta}
                    </h4>

                    <p>
                      <strong>Procedimento:</strong>{" "}
                      {c.Procedimento || "Não informado"}
                    </p>

                    <p>
                      <strong>Status:</strong> {c.Status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer className="dashboard-footer">
        <div className="footer-content">
          <p>© 2025 Instituto Fersi Odontologia</p>

          <div className="footer-icons">
            <a>
              <FaWhatsapp />
            </a>
            <a>
              <FaInstagram />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
