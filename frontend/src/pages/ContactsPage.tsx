import { Contacts } from "../sections/Contacts";

export function ContactsPage() {
  return (
    <>
      <section className="page-hero page-hero--contacts">
        <div className="container page-hero__grid">
          <div>
            <span className="eyebrow">Контакты</span>
            <h1>
              Запишитесь на осмотр удобным способом или приезжайте в наш сервис.
            </h1>
            <p>
              Сервис расположен на территории АГНКС «Черноморнефтегаз». Перед
              визитом отправьте модель автомобиля — мы подскажем, какое
              оборудование подойдет именно вам.
            </p>
          </div>
        </div>
      </section>
      <Contacts />
    </>
  );
}
