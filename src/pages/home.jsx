import { useState } from 'react'
import Navbar from '../Component/Navbar/Navbar.jsx';
import Hero from '../Component/Hero/Hero.jsx'
import Title from '../Component/Title/Title.jsx'
import Campus from '../Component/Campus/Campus.jsx'
import Testimonials from '../Component/Testimonials/Testimonials.jsx'
import Programs from '../Component/Programs/Programs.jsx'
import Contact from '../Component/Contact/Contact.jsx'
import Footer from '../Component/Footer/Footer.jsx'
import VideoPlayer from '../Component/VideoPlayer/VideoPlayer.jsx'
import About from '../Component/About/About.jsx'

 
export function Home(){
  const [playState, setPlayState] = useState(false);
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle='SERVIÇOS' title='NOSSOS SERVIÇOS' />
        <Programs />
        <About setPlayState={setPlayState} />
        <Title subTitle='Galeria' title='Galeria de Fotos' />
        <Campus />
        <Title subTitle='Depoimentos' title='Tudo Sobre' />
        <Testimonials />
        <Title subTitle='Contato' title='Fale Conosco' />
        <Contact />
        <Footer />
      </div>
      <VideoPlayer playState={playState} setPlayState={setPlayState} />
    </div>
  );
}
