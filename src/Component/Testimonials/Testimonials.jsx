import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

const slideForward = ()=>{
    if(tx > -50){
        tx -= 25;
    }
    slider.current.style.transform = `translatex(${tx}%)`
}
const slideBackward = ()=>{
    if(tx < -0){
        tx += 25;
    }
    slider.current.style.transform = `translatex(${tx}%)`

}

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={slideForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={slideBackward}/>
      <div className="slider">
        <ul ref={slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_1} alt="" />
                        <div>
                            <h3>Gustavo Horiquiri</h3>
                            <span>Barretos, SP</span>
                        </div>
                    </div>
                    <p>Sou o Gustavo, Analista de Recursos Humanos focado em Business Intelligence. Tenho um pé na análise de dados e outro no comportamento humano — gosto de transformar números em decisões inteligentes que fazem sentido pras pessoas e pro negócio. Curioso por natureza, estou sempre buscando entender o “porquê” das coisas e como melhorar processos com tecnologia e visão estratégica. Fora do trabalho, curto aprender sobre inovação, desenvolvimento pessoal e tudo que envolva transformar ideias em impacto real.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_2} alt="" />
                        <div>
                            <h3>Victor Ivanoff</h3>
                            <span>Barretos, SP</span>
                        </div>
                    </div>
                    <p>Ivanoff é o cérebro analítico. Conhecido por seu raciocínio afiado e pela calma cirúrgica diante de problemas complexos, ele é o tipo de profissional que não apenas encontra soluções — ele redesenha o mapa inteiro para chegar nelas.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_3} alt="" />
                        <div>
                            <h3>Marcus Stivalletti</h3>
                            <span>Barretos, SP</span>
                        </div>
                    </div>
                    <p>Marcus Stivalletti é o estrategista nato. Sua visão sistêmica e sua capacidade de antecipar cenários o tornam essencial em qualquer mesa de decisão. Ele acredita que a verdadeira liderança está em inspirar, não impor — e vive isso no dia a dia, conduzindo equipes com empatia e clareza.</p>
                </div>
            </li>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src={user_4} alt="" />
                        <div>
                            <h3>Victor Novais</h3>
                            <span>Barretos, SP</span>
                        </div>
                    </div>
                    <p>Já Victor Novais é o criador inquieto. É o que dá cor, forma e movimento às ideias. Sua mente está sempre alguns passos à frente, conectando tecnologia, comportamento humano e design em uma mistura que desafia o comum e redefine o possível.</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
