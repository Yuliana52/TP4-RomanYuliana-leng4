import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contacto.css";

function Contacto() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_rsic15n",     // Service ID
        "template_tljl71w",   // Template ID
        form.current,
        "BpfALH65uv-uMxF9O"   // Public Key
      )
      .then(
        () => {
          alert("✅ Mensaje enviado con éxito!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Error al enviar el mensaje: " + error.text);
        }
      );
  };

  return (
    <div className="contact-container">
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <h2>Contacto</h2>
        <input type="text" name="name" placeholder="Tu nombre" required />
        <input type="email" name="email" placeholder="Tu correo" required />
        <textarea name="message" placeholder="Escribe tu mensaje..." required />
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
}

export default Contacto;
