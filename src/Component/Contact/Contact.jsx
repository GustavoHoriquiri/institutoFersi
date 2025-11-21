import React from 'react';
import './Contact.css';
import msg_icon from '../../assets/msg-icon.png';
import white_arrow from '../../assets/white-arrow.png';

const Contact = () => {
  const [result, setResult] = React.useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult('Carregando...');
    const formData = new FormData(event.target);
    formData.append('access_key', '93f1ef2e-4215-4949-b999-b399d4b8f412');

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult('Enviado com sucesso!');
      event.target.reset();
    } else {
      setResult('Erro ao enviar. Tente novamente.');
    }
  };

  return (
    <div className="contact">
      <div className="contact-col">
        <h3>
          Fale Conosco <img src={msg_icon} alt="ícone mensagem" />
        </h3>
        <form onSubmit={onSubmit}>
          <label>Insira seu Nome *</label>
          <input type="text" name="name" placeholder="Digite seu nome" required />
          <label>Telefone para Contato *</label>
          <input type="tel" name="phone" placeholder="Digite seu número de telefone" required />
          <label>Escreva sua mensagem aqui *</label>
          <textarea name="Mensagem" rows="6" placeholder="Escreva sua Mensagem" required></textarea>
          <button type="submit" className="btn dark-btn">
            Enviar <img src={white_arrow} alt="" />
          </button>
        </form>
        <span>{result}</span>
      </div>

      <div className="contact-col">
        <iframe
          title="Localização Instituto Fersi Odontologia"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3705.8581469060197!2d-48.56543752476971!3d-20.55349357939797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94bb86a7f7e223b3%3A0xa5e0c9998f2e34c4!2sR.%2026%2C%202271%20-%20Aeroporto%2C%20Barretos%20-%20SP%2C%2014770-000!5e0!3m2!1spt-BR!2sbr!4v1730000000000!5m2!1spt-BR!2sbr"
          width="100%"
          height="380"
          style={{ border: '0', borderRadius: '16px' }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
