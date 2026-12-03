import { SectionHeader } from "../components/SectionHeader";
import { workSteps } from "../data/site";

export function Process() {
  return (
    <section className="section process-section">
      <div className="container process-grid">
        <SectionHeader
          eyebrow="Процесс"
          title="Порядок установки и обслуживания ГБО"
          text="Перед началом работ осматриваем автомобиль, согласуем комплект оборудования, выполняем монтаж, настройку и финальную проверку системы."
        />
        <ol className="timeline" role="list" aria-label="Этапы установки ГБО">
          {workSteps.map((step) => {
            const Icon = step.icon;
            return (
              <li className="timeline-item" key={step.title}>
                <div className="icon-badge" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
