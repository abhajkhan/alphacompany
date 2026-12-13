import Link from "next/link";

export default function NotFound(){
  return <main className="alpha-main alpha-inner lost-page">
    <i className="companion pose0" aria-hidden="true"/>
    <p className="alpha-label">404</p>
    <h1>Lost your way?</h1>
    <Link href="/" className="alpha-pill">Back to the homepage ↗</Link>
  </main>;
}
