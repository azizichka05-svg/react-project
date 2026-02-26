import React from "react";
import "./Register.css";

export default function Register() {
  return (
    <div className="contacts">
      
      <div className="contact-item">
        <span className="icon">📍</span>
        <h3>Наш адрес</h3>
        <p>г. Ош, Кыргызстан</p>
      </div>

      <div className="contact-item">
        <span className="icon">📞</span>
        <h3>Телефон</h3>
        <p>
          <a href="tel:+996220671872">+996 220 671 872</a>
        </p>
      </div>

      <div className="contact-item">
        <span className="icon">💬</span>
        <h3>WhatsApp</h3>
        <p>
          <a
            href="https://wa.me/996220671872"
            target="_blank"
            rel="noreferrer"
            className="whatsapp"
          >
            Написать в WhatsApp
          </a>
        </p>
      </div>

      <div className="contact-item">
        <span className="icon">⏰</span>
        <h3>График работы</h3>
        <p>Пн–Вс</p>
        <p className="time">09:00 – 22:00</p>
      </div>

    </div>
  );
}
