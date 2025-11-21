import { useState, useEffect } from "react";
import Navbar from "../Component/Navbar/Navbar.jsx";
import Hero from "../Component/Hero/Hero.jsx";
import Title from "../Component/Title/Title.jsx";
import Campus from "../Component/Campus/Campus.jsx";
import Testimonials from "../Component/Testimonials/Testimonials.jsx";
import Programs from "../Component/Programs/Programs.jsx";
import Contact from "../Component/Contact/Contact.jsx";
import Footer from "../Component/Footer/Footer.jsx";
import VideoPlayer from "../Component/VideoPlayer/VideoPlayer.jsx";
import About from "../Component/About/About.jsx";

// 🔹 Importa os modais
import Login from "../Component/login/login.jsx";
import { SignUpModal } from "../Component/signup/signup.jsx";

// ✨ Importa AOS (efeitos de rolagem)
import AOS from "aos";
import "aos/dist/aos.css";

export function Home() {
  const [playState, setPlayState] = useState(false);

  // 🔹 Estados dos modais
  const [showLogin, setShowLogin] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  // ✨ Inicializa o AOS (efeitos de scroll)
  useEffect(() => {
    AOS.init({
      duration: 1000, // duração das animações
      once: true, // executa só uma vez
      easing: "ease-in-out", // suavidade
    });
  }, []);

  // 🔹 Listener global para abrir o modal de cadastro
  useEffect(() => {
    const handleOpenSignUp = () => {
      setShowLogin(false);
      setShowSignUp(true);
    };

    window.addEventListener("openSignUp", handleOpenSignUp);
    return () => window.removeEventListener("openSignUp", handleOpenSignUp);
  }, []);

  // 🔹 Função para abrir o modal de login
  const handleOpenLogin = () => {
    setShowLogin(true);
  };

  return (
    <div>
      {/* Navbar */}
      <Navbar onOpenLogin={() => setShowLogin(true)} />

      {/* Hero principal */}
      <Hero onOpenLogin={() => setShowLogin(true)} data-aos="fade-up" />

      <div className="container">
        {/* Serviços */}
        <div data-aos="fade-up" data-aos-delay="100">
          <Title subTitle="SERVIÇOS" title="NOSSOS SERVIÇOS" />
        </div>

        <div data-aos="fade-up" data-aos-delay="200">
          {/* Passa função para abrir login quando clicar nos botões */}
          <Programs onOpenLogin={handleOpenLogin} />
        </div>

        {/* Sobre nós */}
        <div data-aos="fade-right" data-aos-delay="300">
          <About setPlayState={setPlayState} />
        </div>

        {/* Galeria */}
        <div data-aos="fade-up" data-aos-delay="400">
          <Title subTitle="Galeria" title="Galeria de Fotos" />
        </div>

        <div data-aos="zoom-in" data-aos-delay="500">
          <Campus />
        </div>

        {/* Contato */}
        <div data-aos="fade-up" data-aos-delay="600">
          <Title subTitle="Contato" title="Fale Conosco" />
        </div>

        <div data-aos="fade-up" data-aos-delay="700">
          <Contact />
        </div>

        <div data-aos="fade-up" data-aos-delay="800">
          <Footer />
        </div>
      </div>

      {/* Player de vídeo */}
      <VideoPlayer playState={playState} setPlayState={setPlayState} />

      {/* Modais */}
      <Login isOpen={showLogin} onClose={() => setShowLogin(false)} />
      <SignUpModal isOpen={showSignUp} onClose={() => setShowSignUp(false)} />
    </div>
  );
}

export default Home;
