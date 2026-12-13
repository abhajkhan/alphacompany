import Link from "next/link";
import SceneLoop from "@/components/brand/SceneLoop";
import "../services/services.css";

export const metadata = { title: "Case studies" };

export default function Work() {
  return (
    <main className="alpha-main alpha-inner services-page">
      <div className="alpha-inner-hero services-hero">
        <div>
          <p className="alpha-label">Work —</p>
          <h1>Selected <strong>work.</strong></h1>
          <p className="alpha-lead">Our professional case studies will be published here.</p>
          <Link href="/contact" className="alpha-pill">Discuss your project ↗</Link>
        </div>
        <div className="service-demo">
          <SceneLoop
            stage="services-stage work-stage"
            src="/work-loop.mp4"
            poster="/work-loop.webp"
            label="Our mascot presents a sample website on an easel and shows how it looks on a phone."
          />
        </div>
      </div>
    </main>
  );
}
