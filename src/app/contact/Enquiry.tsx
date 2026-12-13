"use client";

import { useState, type FormEvent } from "react";

const inbox = "hello@alphacompany.tech";

export default function Enquiry() {
  const [draft, setDraft] = useState(false);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = "Hello Alpha Company,\n\n" + data.get("idea") + "\n\n" + data.get("name") + "\n" + data.get("email");
    setDraft(true);
    window.location.href = "mailto:" + inbox + "?subject=Project%20enquiry&body=" + encodeURIComponent(body);
  }

  return <section className="guided-note">
    <div className="note-heading">
      <h2>Tell us about your idea.</h2>
      <i aria-hidden="true" className={"companion "+(draft?"cheer":"headset")}/>
    </div>
    <p>Write to <a className="alpha-text-link" href={"mailto:"+inbox}>{inbox} ↗</a> or prepare an email below.</p>
    <form className="project-note" onSubmit={prepare} onChange={()=>setDraft(false)}>
      <label>Your name<input autoComplete="name" name="name" required maxLength={80}/></label>
      <label>Your email<input autoComplete="email" name="email" type="email" required maxLength={150}/></label>
      <label>What would you like to build?<textarea name="idea" rows={5} required maxLength={800}
        placeholder="For example, I’d like customers to book visits online."/></label>
      <button type="submit">Open email draft ↗</button>
      <p role="status">{draft ? "Send the draft in your email app. If it didn’t open, email "+inbox+" directly." : "You can review your message before sending it in your email app."}</p>
    </form>
  </section>;
}
