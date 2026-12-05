import { Mail, MapPin, Phone, Timer } from "lucide-react";
import { contactInfo } from "../data/site";
import { MessengerLinks } from "../components/MessengerLinks";

export function Contacts() {
  return (
    <section
      className="section contacts-section section--soft-divider"
      id="contacts"
    >
      <div className="container">
        <span className="eyebrow contact-eyebrow">Связаться с нами</span>
        <div className="contacts-grid">
          <div className="contact-copy">
            <h2>Запишитесь на бесплатный технический осмотр</h2>
            <p>
              Специалист проведет осмотр автомобиля, подберет оптимальную систему
              и рассчитает стоимость установки с учетом особенностей вашего
              автомобиля.
            </p>
            <p>
              Позвоните или напишите в удобный мессенджер, чтобы согласовать время
              визита. Сообщите модель автомобиля — поможем с выбором оборудования.
            </p>
            <a className="button button--primary" href={contactInfo.phoneHref}>
              <Phone size={18} />
              Позвонить в сервис
            </a>
          </div>
          <div className="contact-details">
            <div className="contact-list">
              <a href={contactInfo.phoneHref}>
                <Phone size={20} />
                {contactInfo.phone}
              </a>
              <a href={`mailto:${contactInfo.email}`}>
                <Mail size={20} />
                {contactInfo.email}
              </a>
              <a className="contact-address" href={contactInfo.route} target="_blank" rel="noreferrer">
                <MapPin size={20} />
                <div className="contact-address__text">
                  {contactInfo.address}
                  <small className="contact-address__hint">Построить маршрут</small>
                </div>
              </a>
              <span>
                <Timer size={20} />
                {contactInfo.schedule}
              </span>
            </div>

            <div className="messenger-block">
              <span>Напишите нам</span>
              <MessengerLinks />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
