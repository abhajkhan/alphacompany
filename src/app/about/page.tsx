import { StudioArt } from "@/components/brand/Studio";
import Link from "next/link";
export const metadata={title:"About"};
export default function About(){return <main className="alpha-main alpha-inner"><div className="alpha-inner-hero"><StudioArt/><p className="alpha-label">About —</p><h1>Good work starts with <strong>listening.</strong></h1></div><p className="alpha-lead">Alpha Company is an independent software studio building digital products around real needs.</p><section><h2>Build together.</h2><p>We listen, shape ideas into prototypes and refine them with you. Larger projects are delivered in useful increments.</p></section><Link className="alpha-pill" href="/contact">Let’s talk ↗</Link></main>}
