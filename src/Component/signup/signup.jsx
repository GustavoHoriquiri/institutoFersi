import { useState, useEffect, useRef } from 'react';
import './signup.css';
import close from "../../assets/x.png";
import eye from "../../assets/eye.png";
import eyeClosed from "../../assets/eye-closed.png";
import api from '../../services/api';

export function SignUpModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [cpf, setCpf] = useState('');
  const [showSenha, setShowSenha] = useState(false);

  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const nascimentoRef = useRef();

  function htmlDateToISO(htmlDate) {
    if (!htmlDate) return null;
    const date = new Date(htmlDate);
    return date.toISOString();
  }

  function formatCPF(value) {
    value = value.replace(/\D/g, '');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return value;
  }

  const handleCpfChange = (e) => {
    setCpf(formatCPF(e.target.value));
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => (document.body.style.overflow = 'unset');
  }, [isOpen]);

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const nascimentoISO = htmlDateToISO(nascimentoRef.current.value);

      const payload = {
        email,
        name: nameRef.current.value,
        password: passwordRef.current.value,
        nascimento: nascimentoISO,
        cpf: cpf.replace(/\D/g, ''),
      };

      console.log("📤 Enviando cadastro:", payload);

      // 🔥 AQUI A ROTA CERTA
      await api.post('/auth/cadastro', payload);

      alert('Usuário Cadastrado com Sucesso');
      window.location.reload();
    } catch (err) {
      console.error("Erro ao cadastrar:", err);
      alert('Erro ao Cadastrar Usuário');
    }
  }

  if (!isOpen) return null;

  return (
    <div className="login-container" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <div className="title-login">
          <h2>Registrar!</h2>
          <button className="button-close" onClick={onClose}>
            <img src={close} alt="Fechar" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="input-container">
          <div className="input-group">
            <label>Nome</label>
            <input type="text" className="input" ref={nameRef} required />
          </div>

          <div className="input-group">
            <label>E-mail</label>
            <input
              type="email"
              className="input"
              ref={emailRef}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>CPF</label>
            <input
              type="text"
              className="input"
              value={cpf}
              onChange={handleCpfChange}
              maxLength={14}
              required
            />
          </div>

          <div className="input-group">
            <label>Data de Nascimento</label>
            <input type="date" className="input" ref={nascimentoRef} required />
          </div>

          <div className="input-group senha-input">
            <label>Senha</label>
            <input
              type={showSenha ? 'text' : 'password'}
              className="input"
              ref={passwordRef}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
            <span
              className="show-hide"
              onClick={() => setShowSenha(!showSenha)}
            >
              <img src={showSenha ? eyeClosed : eye} alt="mostrar senha" />
            </span>
          </div>

          <div className="remember">
            <label htmlFor="remember">Lembre-se de mim</label>
            <input type="checkbox" id="remember" />
          </div>

          <button type="submit">REGISTRAR</button>
        </form>
      </div>
    </div>
  );
}
