import { AppLink } from "../components/AppLink";
import { routes } from "../lib/navigation";

const featuredBrands = ["Toyota", "Kia", "Hyundai", "Volkswagen", "Mercedes", "Lada", "Ford", "Chevrolet", "Nissan"];

export function Brands() {
  return (
    <section className="brands-section" aria-label="Марки автомобилей">
      <div className="container brands-panel">
        <div className="brands-heading">
          <span className="eyebrow">Марки авто</span>
          <h2>ГБО для вашего автомобиля</h2>
        </div>
        <p className="brands-models">
          {featuredBrands.join(", ")} и другие марки.
        </p>
        <AppLink className="button button--ghost brands-link" to={routes.works}>
          Работы по маркам авто
        </AppLink>
      </div>
    </section>
  );
}
