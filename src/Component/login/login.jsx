// Login.jsx
import { useState, useEffect, useRef } from 'react';
import './login.css';
import close from "../../assets/x.png";
import eye from "../../assets/eye.png"
import eyeClosed from "../../assets/eye-closed.png"
import api from "../../../services/api.js"

 export function LoginModal({ isOpen, onClose, onSignUp }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showSenha, setShowSenha] = useState(false);
  const emailRef = useRef()
  const passwordRef = useRef()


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


  function signUp(){
    onClose() 
    onSignUp()
  }

   async function handleSubmit(event){
    event.preventDefault()

    try{
    const { status, data:token } = await api.post('/login', {
      email: emailRef.current.value,
      password: passwordRef.current.value,

    })
    if(status != 200)return

    localStorage.setItem('token', token)

   

    window.location.reload()
    
  } catch{
    alert("Senha ou e-mail incorretos")
  }
  }


  if (!isOpen) return null; // Não renderiza se não estiver aberto

  return (
    <div className="login-container" onClick={onClose}>
      <div className="login-box" onClick={(e) => e.stopPropagation()}>
        <div className="title-login">
          <h2 className="title-login">Bem-vindo!</h2>
          <button className="button-close" onClick={onClose}><img src={close} alt="" /></button>
        </div>
        
        <div className="input-container">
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
            <a href="#" className="esqueci-senha" >Esqueci minha senha</a>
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
            ENTRAR
          </button>
          
          <button className="sign-up" onClick={signUp}>
            Clique aqui e cadastre-se
          </button>
        </div>
      </div>
    </div>
  );
}
