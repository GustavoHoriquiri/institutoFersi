import { useState } from "react";
import "./login.css";
import eye from "../../assets/eye.png";
import eyeClosed from "../../assets/eye-closed.png";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Login({ isOpen, onClose, onSignUp }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);

      toast.success("Login realizado com sucesso!", {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: true,
        theme: "colored",
      });

      setTimeout(() => {
        onClose();

        if (res.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      }, 1500);

    } catch (err) {
      toast.error(err.response?.data?.message || "Erro ao fazer login!", {
        position: "top-center",
        autoClose: 2000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <ToastContainer />

        <div className="title-login">
          <h2>Bem-vindo!</h2>
          <button className="button-close" onClick={onClose}>✖</button>
        </div>

        <form onSubmit={handleLogin}>

          {/* INPUT DE E-MAIL */}
          <div className="input-group">
            <label>E-mail</label>
            <input
              type="email"
              className="input"   // 🔥 ESSENCIAL
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* INPUT DE SENHA */}
          <div className="input-group senha-input">
            <label>Senha</label>
            <input
              type={showPassword ? "text" : "password"}
              className="input"   // 🔥 ESSENCIAL
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <img
              src={showPassword ? eyeClosed : eye}
              className="show-hide"
              onClick={() => setShowPassword(!showPassword)}
              alt="Mostrar senha"
            />
          </div>

          {/* BOTÃO ENTRAR */}
          <button type="submit" disabled={loading}>
            {loading ? "Entrando..." : "Entrar"}
          </button>

          {/* BOTÃO CRIAR CONTA */}
          <button
            type="button"
            className="sign-up"
            onClick={() => {
              onClose();
              setTimeout(() => onSignUp(), 300);
            }}
          >
            Criar conta
          </button>
        </form>
      </div>
    </div>
  );
}
