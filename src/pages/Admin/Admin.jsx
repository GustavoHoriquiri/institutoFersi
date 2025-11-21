import { useEffect, useState } from "react";
import {
  FaUsers,
  FaClipboardList,
  FaArrowLeft,
  FaArrowRight,
  FaSave,
  FaTimes,
} from "react-icons/fa";
import api from "../../services/api";
import "./Admin.css";

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  // Pacientes
  const [pacientes, setPacientes] = useState([]);
  const [buscaNome, setBuscaNome] = useState("");
  const [buscaCPF, setBuscaCPF] = useState("");
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [pacientesPorPagina] = useState(10);

  const [editandoPaciente, setEditandoPaciente] = useState(null);
  const [formEdicao, setFormEdicao] = useState({});

  // Histórico Admin
  const [consultas, setConsultas] = useState([]);
  const [fNome, setFNome] = useState("");
  const [fTelefone, setFTelefone] = useState("");
  const [fData, setFData] = useState("");

  // ==============================
  // 🔐 Autenticação + Stats
  // ==============================
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) return (window.location.href = "/");
    if (role !== "admin") return (window.location.href = "/dashboard");

    async function carregarStats() {
      try {
        const res = await api.get("/api/admin/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setStats({
          acessadoPor: res.data?.data?.acessadoPor || "Administrador",
          totalUsuarios: res.data?.data?.totalUsuarios || 0,
          admins: res.data?.data?.admins || 1,
          horario:
            res.data?.data?.horario || new Date().toLocaleString("pt-BR"),
        });
      } catch {
        setStats({
          acessadoPor: "Administrador",
          totalUsuarios: 0,
          admins: 1,
          horario: new Date().toLocaleString("pt-BR"),
        });
      }
    }

    carregarStats();
  }, []);

  // ==============================
  // 🔵 Carregar Consultas Admin
  // ==============================
  async function carregarConsultas() {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/api/agenda/admin", {
        headers: { Authorization: `Bearer ${token}` },
        params: {
          nome: fNome || undefined,
          telefone: fTelefone || undefined,
          data: fData || undefined,
        },
      });

      setConsultas(res.data.consultas || []);
    } catch (err) {
      console.error("Erro ao carregar histórico:", err);
      alert("Erro ao carregar consultas.");
    }
  }

  // ==============================
  // 🔵 Carregar Pacientes
  // ==============================
  async function carregarPacientes() {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/api/admin/pacientes", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPacientes(Array.isArray(res.data) ? res.data : []);
    } catch {
      alert("Erro ao carregar pacientes.");
    }
  }

  // ==============================
  // 🔵 Trocar Seção
  // ==============================
  function handleSectionToggle(section) {
    setActiveSection(section);

    if (section === "pacientes") carregarPacientes();
    if (section === "historico") carregarConsultas();
  }

  // ==============================
  // 🔵 Filtros Pacientes
  // ==============================
  const pacientesFiltrados = pacientes.filter((p) => {
    const nomeOK =
      buscaNome.trim() === "" ||
      p.name?.toLowerCase().includes(buscaNome.toLowerCase());
    const cpfOK =
      buscaCPF.trim() === "" || p.cpf?.includes(buscaCPF.trim());

    return nomeOK && cpfOK;
  });

  const indexUltimo = paginaAtual * pacientesPorPagina;
  const indexPrimeiro = indexUltimo - pacientesPorPagina;
  const pacientesVisiveis = pacientesFiltrados.slice(
    indexPrimeiro,
    indexUltimo
  );

  const totalPaginas = Math.ceil(
    pacientesFiltrados.length / pacientesPorPagina
  );

  const mudarPagina = (num) => setPaginaAtual(num);

  // ==============================
  // ✏️ Editar Paciente
  // ==============================
  const handleEditar = (paciente) => {
    setEditandoPaciente(paciente.id);
    setFormEdicao({
      name: paciente.name,
      email: paciente.email,
      cpf: paciente.cpf,
      nascimento: paciente.nascimento?.split("T")[0] || "",
    });
  };

  const handleSalvar = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(`/api/admin/pacientes/${id}`, formEdicao, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Paciente atualizado!");
      setEditandoPaciente(null);
      carregarPacientes();
    } catch {
      alert("Erro ao salvar.");
    }
  };

  const handleExcluir = async (id) => {
    if (!window.confirm("Confirmar exclusão?")) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/api/admin/pacientes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Paciente excluído.");
      carregarPacientes();
    } catch (err) {
      console.error("API ERROR:", err);
      alert(
        err.response?.data?.message ||
          "Erro ao excluir paciente. Tente novamente."
      );
    }
  };

  // ==============================
  // 🚪 Logout
  // ==============================
  function handleLogout() {
    localStorage.clear();
    window.location.href = "/";
  }

  // ==============================
  // 🧱 RENDER
  // ==============================
  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>Painel Administrativo 🦷</h1>
        <button className="logout-btn" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <main className="admin-main">
        <h2>Bem-vindo, {stats?.acessadoPor || "Administrador"} 👋</h2>

        {/* CARDS */}
        <div className="cards">
          <div className="card">
            <h3>Total de Pacientes</h3>
            <p>{stats?.totalUsuarios ?? "—"}</p>
          </div>
          <div className="card">
            <h3>Admins</h3>
            <p>{stats?.admins ?? "—"}</p>
          </div>
          <div className="card">
            <h3>Último acesso</h3>
            <p>{stats?.horario ?? "—"}</p>
          </div>
        </div>

        {/* BOTÕES */}
        <div className="section-buttons">
          <button
            onClick={() => handleSectionToggle("pacientes")}
            className={activeSection === "pacientes" ? "active" : ""}
          >
            <FaUsers className="icon-btn" />
            Gestão de Pacientes
          </button>

          <button
            onClick={() => handleSectionToggle("historico")}
            className={activeSection === "historico" ? "active" : ""}
          >
            <FaClipboardList className="icon-btn" />
            Histórico de Consultas
          </button>
        </div>

        {/* =============================
            SEÇÃO PACIENTES
        ============================= */}
        {activeSection === "pacientes" && (
          <div className="clientes-section">
            <h3>
              <FaUsers className="titulo-icon" /> Gestão de Pacientes
            </h3>

            <div className="filtros">
              <input
                type="text"
                placeholder="Buscar por nome..."
                value={buscaNome}
                onChange={(e) => setBuscaNome(e.target.value)}
              />
              <input
                type="text"
                placeholder="Buscar por CPF..."
                value={buscaCPF}
                onChange={(e) => setBuscaCPF(e.target.value)}
              />
            </div>

            <table className="tabela-clientes">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>CPF</th>
                  <th>Nascimento</th>
                  <th>Ações</th>
                </tr>
              </thead>

              <tbody>
                {pacientesVisiveis.length ? (
                  pacientesVisiveis.map((p) => (
                    <>
                      <tr key={p.id}>
                        <td>{p.name}</td>
                        <td>{p.email}</td>
                        <td>{p.cpf}</td>
                        <td>
                          {p.nascimento
                            ? new Date(p.nascimento).toLocaleDateString(
                                "pt-BR"
                              )
                            : "—"}
                        </td>
                        <td className="acoes">
                          <button
                            className="btn-editar"
                            onClick={() => handleEditar(p)}
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-excluir"
                            onClick={() => handleExcluir(p.id)}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>

                      {/* Linha de edição */}
                      {editandoPaciente === p.id && (
                        <tr className="linha-edicao">
                          <td colSpan="5">
                            <div className="form-edicao">
                              <input
                                value={formEdicao.name}
                                onChange={(e) =>
                                  setFormEdicao({
                                    ...formEdicao,
                                    name: e.target.value,
                                  })
                                }
                              />
                              <input
                                value={formEdicao.email}
                                onChange={(e) =>
                                  setFormEdicao({
                                    ...formEdicao,
                                    email: e.target.value,
                                  })
                                }
                              />
                              <input
                                value={formEdicao.cpf}
                                onChange={(e) =>
                                  setFormEdicao({
                                    ...formEdicao,
                                    cpf: e.target.value,
                                  })
                                }
                              />
                              <input
                                type="date"
                                value={formEdicao.nascimento}
                                onChange={(e) =>
                                  setFormEdicao({
                                    ...formEdicao,
                                    nascimento: e.target.value,
                                  })
                                }
                              />

                              <div className="acoes-edicao">
                                <button
                                  onClick={() => handleSalvar(p.id)}
                                  className="btn-salvar"
                                >
                                  <FaSave /> Salvar
                                </button>
                                <button
                                  onClick={() => setEditandoPaciente(null)}
                                  className="btn-cancelar"
                                >
                                  <FaTimes /> Cancelar
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      Nenhum paciente encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {totalPaginas > 1 && (
              <div className="paginacao">
                <button
                  onClick={() =>
                    mudarPagina(Math.max(paginaAtual - 1, 1))
                  }
                  disabled={paginaAtual === 1}
                >
                  <FaArrowLeft />
                </button>

                {[...Array(totalPaginas)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => mudarPagina(i + 1)}
                    className={paginaAtual === i + 1 ? "ativo" : ""}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    mudarPagina(
                      Math.min(paginaAtual + 1, totalPaginas)
                    )
                  }
                  disabled={paginaAtual === totalPaginas}
                >
                  <FaArrowRight />
                </button>
              </div>
            )}
          </div>
        )}

        {/* =============================
            SEÇÃO HISTÓRICO DE CONSULTAS
        ============================= */}
        {activeSection === "historico" && (
          <div className="clientes-section">
            <h3>
              <FaClipboardList className="titulo-icon" />
              Histórico de Consultas
            </h3>

            {/* Filtros */}
            <div className="filtros">
              <input
                type="text"
                placeholder="Nome do paciente..."
                value={fNome}
                onChange={(e) => setFNome(e.target.value)}
              />
              <input
                type="text"
                placeholder="Telefone..."
                value={fTelefone}
                onChange={(e) => setFTelefone(e.target.value)}
              />
              <input
                type="date"
                value={fData}
                onChange={(e) => setFData(e.target.value)}
              />

              <button onClick={carregarConsultas} className="btn-filtrar">
                Filtrar
              </button>
            </div>

            {/* Tabela */}
            <table className="tabela-clientes">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Telefone</th>
                  <th>Procedimento</th>
                  <th>Dentista</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {consultas.length ? (
                  consultas.map((c) => (
                    <tr key={c.ConsultaID}>
                      <td>
                        {new Date(c.DataConsulta).toLocaleDateString(
                          "pt-BR"
                        )}
                      </td>
                      <td>{c.HoraConsulta}</td>
                      <td>{c.Paciente?.Nome}</td>
                      <td>{c.Paciente?.Telefone}</td>
                      <td>{c.Procedimento}</td>
                      <td>{c.Dentista?.Nome}</td>
                      <td>{c.Status}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      Nenhuma consulta encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
