import Enquiry from "./Enquiry";
import { StudioArt } from "@/components/brand/Studio";
export const metadata={title:"Contact"};
export default function Contact(){return <main className="alpha-main alpha-inner"><div className="alpha-inner-hero"><StudioArt/><p className="alpha-label">Contact —</p><h1>Let’s build something <strong>together.</strong></h1></div><Enquiry /><section><h2>Work with us.</h2><p>Interested in joining Alpha? Tell us about yourself and share your work.</p><a className="alpha-text-link" href="mailto:careers@alphacompany.tech">careers@alphacompany.tech ↗</a></section></main>}
