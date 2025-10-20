// Refatorar
import { useState, useEffect, useRef } from 'react';
import './signup.css';
import close from "../../assets/x.png";
import eye from "../../assets/eye.png"
import eyeClosed from "../../assets/eye-closed.png"
import api from '../../../services/api';


 export function SignUpModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showSenha, setShowSenha] = useState(false);
  const nameRef = useRef()
  const emailRef = useRef()
  const passwordRef = useRef()
  const nascimentoRef = useRef()
  const cpfRef = useRef()

  function htmlDateToISO(htmlDate) {
  if (!htmlDate) return null

  const date = new Date(htmlDate)
  return date.toISOString()
}

useEffect(() => {
    if (isOpen) {
      // Bloqueia a rolagem
      document.body.style.overflow = 'hidden';
    } else {
      // Restaura a rolagem
      document.body.style.overflow = 'unset';
    }

    // Cleanup: garante que a rolagem seja restaurada ao desmontar
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);


  async function handleSubmit(event){
    event.preventDefault()

    try{

      const dtNascimento = htmlDateToISO(nascimentoRef.current.value)

    await api.post('/cadastro', {
      email: emailRef.current.value,
      name: nameRef.current.value,
      password: passwordRef.current.value,
      nascimento: dtNascimento,
      cpf: cpfRef.current.value
    })
    alert("Usuário Cadastrado com Sucesso")
    window.location.reload()
  } catch{
    alert("Erro ao Cadastrar Usuário")
  }
  }


  if (!isOpen) return null; // Não renderiza se não estiver aberto

  return (
    <div className="login-container" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <div className="title-login">
          <h2 className="title-login">Registrar!</h2>
          <button className="button-close" onClick={onClose}><img src={close} alt="" /></button>
        </div>
        <div className="input-container">
          <div>
            <label>Nome</label>
            <input 
              type="text" 
              className="input"
              ref={nameRef}
            />
          </div>

          <div>
            <label>E-mail</label>
            <input 
              type="text" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="input"
              ref={emailRef}
            />
          </div>

           <div>
            <label>CPF</label>
            <input 
              type="text" 
              className="input"
              ref={cpfRef}
            />
          </div>

          <div>
            <label>Data de Nascimento</label>
            <input 
              type="date" 
              className="input"
              ref={nascimentoRef}
            />
          </div>
          
          <div>
            <label>Senha</label>
            <div className="senha-input">
              <input 
                type={showSenha ? 'text' : 'password'} 
                value={senha} 
                onChange={(e) => setSenha(e.target.value)} 
                className="input"
                ref={passwordRef}
              />
              <span 
                className="show-hide"
                onClick={() => setShowSenha(!showSenha)}
              >
                {showSenha ? <img src={eyeClosed}/> : <img src={eye}/>}
              </span>
            </div>
          </div>
          
          <div className="remember">
            <label htmlFor='remember'>
              Lembre-se de mim
            </label>
              <input type="checkbox"id="remember"/> 
          </div>
          
          <button 
            onClick={handleSubmit}
          >
            REGISTRAR
          </button>
          
        </div>
      </div>     
    </div>
  );
}