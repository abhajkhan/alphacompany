import Link from "next/link";
import SceneLoop from "@/components/brand/SceneLoop";
import "../services/services.css";

export const metadata = { title: "About" };

export default function About() {
  return (
    <main className="alpha-main alpha-inner services-page">
      <div className="alpha-inner-hero services-hero">
        <div>
          <p className="alpha-label">About —</p>
          <h1>Good work starts with <strong>listening.</strong></h1>
          <p className="alpha-lead">Alpha Company is an independent software studio building digital products around real needs.</p>
        </div>
        <div className="service-demo">
          <SceneLoop
            stage="services-stage about-stage"
            src="/about-loop.mp4"
            poster="/about-loop.webp"
            label="Our mascot pauses at a laptop to read a message, nods and returns to work."
          />
        </div>
      </div>
      <section>
        <h2>Build together.</h2>
        <p>We listen, shape ideas into prototypes and refine them with you. Larger projects are delivered in useful increments.</p>
      </section>
      <Link className="alpha-pill" href="/contact">Let’s talk ↗</Link>
    </main>
  );
}
