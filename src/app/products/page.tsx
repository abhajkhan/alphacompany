import SceneLoop from "@/components/brand/SceneLoop";
import "../services/services.css";

export const metadata = { title: "Products" };

export default function Products() {
  return (
    <main className="alpha-main alpha-inner services-page">
      <div className="alpha-inner-hero services-hero">
        <div>
          <p className="alpha-label">Products —</p>
          <h1>Ideas into <strong>products.</strong></h1>
          <p className="alpha-lead">Our product showcase is being prepared.</p>
        </div>
        <div className="service-demo">
          <SceneLoop
            stage="services-stage products-stage"
            src="/products-loop.mp4"
            poster="/products-loop.webp"
            label="Our mascot opens a box and three colourful app icons float out."
          />
        </div>
      </div>
    </main>
  );
}
