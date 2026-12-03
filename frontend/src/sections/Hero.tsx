import {
  Award,
  CheckCircle2,
  Star,
  ThumbsUp,
} from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "../assets/hero-workshop-brand.jpg";

export function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="hero-brand-kicker">
            <span>СТО «ТрансГаз»</span>
            <strong>Установка ГБО в Крыму</strong>
          </div>
          <h1>Установка метанового и пропанового ГБО под ключ</h1>
          <p>
            Подберём ГБО под ваш автомобиль, аккуратно установим и настроим.
            Проверим работу системы и поможем с дальнейшим обслуживанием.
          </p>
          <div className="hero-actions">
            <a className="button button--primary" href="/contacts">
              Рассчитать стоимость
            </a>
            <a className="button button--ghost button--dark" href="/services">
              Как проходит установка
            </a>
          </div>
          <div className="hero-proof" role="group" aria-label="Опыт и оценка сервиса">
            <div className="hero-proof__item">
              <Star size={18} />
              <strong>4,8</strong>
              <span>на Яндекс Картах</span>
            </div>
            <div className="hero-proof__item">
              <ThumbsUp size={18} />
              <strong>1000+</strong>
              <span>установок ГБО</span>
            </div>
            <div className="hero-proof__item">
              <Award size={18} />
              <strong>12+</strong>
              <span>лет опыта</span>
            </div>
          </div>
          <div className="hero-trust">
            <CheckCircle2 size={18} />
            <span>Бесплатный осмотр перед подбором ГБО</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <img
            src={heroImage}
            alt="Современный сервис установки газового оборудования"
          />
          <div className="hero-card">
            <strong>До 45%</strong>
            <span>
              экономии на топливе при грамотном подборе, монтаже и настройке ГБО
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
