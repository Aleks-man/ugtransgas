import { Contacts } from "../sections/Contacts";

export function ContactsPage() {
  return (
    <>
      <section className="page-hero page-hero--contacts">
        <div className="container page-hero__grid">
          <div>
            <span className="eyebrow">Контакты</span>
            <h1>Как нас найти и связаться</h1>
            <p>
              Наш сервис — в селе Чистенькое, на территории метановой заправки
              АГНКС «Черноморнефтегаз».
            </p>
          </div>
        </div>
      </section>
      <Contacts />
    </>
  );
}
