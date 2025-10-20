import React, { Fragment, useEffect, useState } from 'react'
import './Navbar.css'
import logo from '../../assets/Instituto Fersi Odontologia.png'
import menu_icon from '../../assets/menu-icon.png'
import { Link } from 'react-scroll'
import { LoginModal } from '../login/login'
import { SignUpModal } from '../signup/signup'
import sair from '../../assets/log-out.png'

const Navbar = () => {

    const[sticky, setSticky] = useState(false);

    useEffect(()=>{
      window.addEventListener('scroll', ()=>{
        window.scrollY > 50 ? setSticky(true) : setSticky(false)
        })
    },[]);

    const [mobileMenu, setMobileMenu] = useState(false);
    const ToggleMenu = () =>{
      mobileMenu? setMobileMenu(false) : setMobileMenu(true);
    }

    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    const [isSignUpModalOpen, setIsSignUpModalOpen] = useState(false);

    function readToken(){
    const token = localStorage.getItem('token')

    if(token != null){
      return token
    } 
    return null
  }

  function handleClearToken(){
    localStorage.removeItem('token')
    window.location.reload()
  }
    
  return (
    <Fragment>
    <LoginModal
    isOpen={isLoginModalOpen}           
    onClose={() => setIsLoginModalOpen(false)}
    onSignUp={() => setIsSignUpModalOpen(true)}
    />
    <SignUpModal
    isOpen={isSignUpModalOpen}           
    onClose={() => setIsSignUpModalOpen(false)}
    />
    <nav className={`container ${sticky? 'dark-nav' : ''}`}>
      <img src={logo} alt="" className='logo' />
      <ul className={mobileMenu?'':'hide-mobile-menu'}>
        <li><Link to='hero' smooth={true} offset={0} duration={500}>Home</Link></li>
        <li><Link to='program' smooth={true} offset={-260} duration={500}>Serviços</Link></li>
        <li><Link to='about' smooth={true} offset={-150} duration={500}>Sobre</Link></li>
        <li><Link to='campus' smooth={true} offset={-260} duration={500}>Galeria</Link></li>
        <li><Link to='testimonials' smooth={true} offset={-260} duration={500}>Depoimentos</Link></li>
        <li><Link to='contact' smooth={true} offset={-260} duration={500}>Contato</Link></li>
    {readToken() != null? <Fragment>
      <li><a href="/dashboard"><button className='btn'>Área do cliente</button></a></li> 
      <li> <button className="btn" onClick={handleClearToken}><img src={sair} alt="" /></button></li> 
    </Fragment>
    :<li><button className='btn' onClick={() => setIsLoginModalOpen(true)}>Já sou cliente</button></li>}
      </ul>
      <img src={menu_icon} alt="" className='menu-icon' onClick={ToggleMenu}/>
    </nav>
    </Fragment>
  )
}

export default Navbar
