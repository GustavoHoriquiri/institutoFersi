import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Carregando....");
    const formData = new FormData(event.target);

    formData.append("access_key", "93f1ef2e-4215-4949-b999-b399d4b8f412");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Enviado com Sucesso!");
      event.target.reset();
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
      <div className="contact-col">
        <h3>Entre em Contato <img src={msg_icon} alt="" /></h3>
        <p>dnkasnsdncscsjcuhscnsjncsjncsicnbsdjcbshjcdjshcbhjsdc sjhbcjshc iscbasci</p>
        <ul>
            <li><img src={mail_icon} alt="" />@institutofersi</li>
            <li><img src={phone_icon} alt="" />17 92003-1014</li>
            <li><img src={location_icon} alt="" />Rua 26, nº2271 - Aeroporto - Barretos/SP</li>
        </ul>
      </div>
      <div className="contact-col">
        <form onSubmit={onSubmit}>
            <label>Insira seu Nome *</label>
            <input type="text" name='name' placeholder='Digite seu nome'required/>
            <label>Telefone para Contato *</label>
            <input type="tel" name='phone' placeholder='Digite seu número de telefone' required/>
            <label>Escreva sua mensagem aqui *</label>
            <textarea name="Mensagem" rows="6" placeholder='Escreva sua Mensagem' required></textarea>
            <button type='submit' className='btn dark-btn'>Enviar <img src={white_arrow} alt="" /></button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  )
}

export default Contact
