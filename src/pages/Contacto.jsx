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
      {/* Formulario */}
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <h2>Contacto</h2>
        <input type="text" name="name" placeholder="Tu nombre" required />
        <input type="email" name="email" placeholder="Tu correo" required />
        <textarea name="message" placeholder="Escribe tu mensaje..." required />
        <button type="submit">Enviar</button>
      </form>

      {/* Mapa */}
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.313370312001!2d-65.42319778511603!3d-26.8300584831665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225cc08aaf3451%3A0x8e6d3ecf637f83d6!2sSan%20Miguel%20de%20Tucum%C3%A1n%2C%20Tucum%C3%A1n!5e0!3m2!1ses!2sar!4v1696292599000!5m2!1ses!2sar"
          width="100%"
          height="100%"
          style={{ border: "0" }}
          allowFullScreen=""
          loading="lazy"
          title="Ubicación"
        ></iframe>
      </div>
    </div>
  );
}

export default Contacto;
