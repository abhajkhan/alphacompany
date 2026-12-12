import { StudioArt } from "@/components/brand/Studio";
import Link from "next/link";
export const metadata={title:"Case studies"};
export default function Work(){return <main className="alpha-main alpha-inner"><div className="alpha-inner-hero"><StudioArt/><p className="alpha-label">Work —</p><h1>Selected <strong>work.</strong></h1></div><p className="alpha-lead">Our professional case studies will be published here.</p><Link href="/contact" className="alpha-pill">Discuss your project ↗</Link></main>}
