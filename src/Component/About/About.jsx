import React from 'react';
import './About.css';
import fotoEmpresa from '../../assets/foto-empresa.png'; // 👈 imagem real da empresa

const About = () => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={fotoEmpresa} alt="Instituto Fersi Odontologia" className="about-img" />
      </div>

      <div className="about-right">
        <h3>Sobre NÓS</h3>
        <h2>Transformando sorrisos, cuidando de pessoas</h2>
        <p>
          O <strong>Instituto Fersi Odontologia</strong> nasceu com o propósito de unir tecnologia, 
          conhecimento e acolhimento humano para transformar o cuidado com a saúde bucal em uma 
          experiência de confiança e bem-estar.
        </p>

        <p>
          Nossa clínica foi pensada para oferecer conforto e modernidade, com um ambiente preparado 
          para atender todas as idades. Aqui, cada detalhe, desde o atendimento até os procedimentos 
          é guiado por dedicação, empatia e compromisso com a qualidade.
        </p>

        <p>
          Durante o desenvolvimento do nosso projeto digital, buscamos refletir exatamente essa essência: 
          um espaço moderno, acessível e humano, onde o paciente encontra informação, praticidade e 
          proximidade com quem mais entende de sorrisos.
        </p>
      </div>
    </div>
  );
};

export default About;
