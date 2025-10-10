import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src={about_img} alt="" className='about-img'/>
        <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
      </div>
      <div className="about-right">
        <h3>Sobre ODONTOLOGIA</h3>
        <h2>Pensando sempre na sua saúde bucal</h2>
        <p>A saúde bucal vai muito além de ter um sorriso bonito. Ela está diretamente ligada ao bem-estar geral do corpo, já que problemas na boca podem refletir em outras áreas, como coração, estômago e até no controle da diabetes. A higienização diária com escovação correta, uso de fio dental e visitas regulares ao dentista são medidas essenciais para prevenir cáries, gengivite e mau hálito.</p>
        <p>Outro ponto importante é a alimentação: reduzir o consumo de açúcar e priorizar alimentos ricos em cálcio e vitaminas ajuda a manter dentes e gengivas mais fortes. Além disso, beber bastante água contribui para equilibrar o pH da boca e evitar a formação de placas bacterianas.</p>
        <p>Cuidar da saúde bucal não deve ser visto apenas como estética, mas como parte de um estilo de vida saudável. Um sorriso bem cuidado é reflexo de atenção com o corpo todo.</p>
      </div>
    </div>
  )
}

export default About
