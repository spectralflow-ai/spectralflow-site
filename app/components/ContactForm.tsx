"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { sendEnquiry } from "../actions/contact";
import {
  CONTACT_EMAIL as EMAIL,
  INTENTS,
  mailtoFor,
  toIntent,
  type Intent,
} from "../lib/contact";
import { INTENTS as INTENTS_FR, mailtoFor as mailtoForFr } from "../lib/fr/contact";
import { langOf } from "../lib/i18n";

/** The form's own words, in each language. */
const WORDS = {
  en: { sent: "Message sent.", reply: "We read everything and reply personally, usually within two working days.", orgPro: "Organisation (professional affiliation)", publication: "Publication", org: "Organisation", about: "I am writing about", name: "Name", email: "Email", message: "Message", placeholder: "How can we help?", sending: "Sending", send: "Send message", check: (f: string) => `Please check this field: ${f}.`, optional: " (optional)", orWrite: "Or write directly to", notSent: "Your message could not be sent from this page. Your email software should open with the text ready to send. If nothing opens, your text is still above: please send it to" },
  fr: { sent: "Message envoyé.", reply: "Nous lisons tout et répondons personnellement, en général sous deux jours ouvrés.", orgPro: "Organisation (rattachement professionnel)", publication: "Publication", org: "Organisation", about: "J’écris au sujet de", name: "Nom", email: "Adresse électronique", message: "Message", placeholder: "Comment pouvons-nous vous aider ?", sending: "Envoi en cours", send: "Envoyer le message", check: (f: string) => `Vérifiez ce champ : ${f}.`, optional: " (facultatif)", orWrite: "Ou écrivez directement à", notSent: "Votre message n’a pas pu partir depuis cette page. Votre logiciel de messagerie devrait s’ouvrir avec le texte prêt à envoyer. Si rien ne s’ouvre, votre texte est toujours ci-dessus : envoyez-le à" },
};

/** The form, with the contact reason read from ?intent= in the URL. */
export default function ContactForm() {
  const params = useSearchParams();
  return <ContactFormBody fromUrl={toIntent(params.get("intent"))} />;
}

/** The same form with no reason preselected. Used as the server-rendered
 *  fallback while the URL is read, so the form is in the initial HTML and
 *  the page does not shift when it hydrates. */
export function ContactFormStatic() {
  return <ContactFormBody fromUrl={null} />;
}

function ContactFormBody({ fromUrl }: { fromUrl: Intent | null }) {
  const fr = langOf(usePathname()) === "fr";
  const w = fr ? WORDS.fr : WORDS.en;
  const intents = fr ? INTENTS_FR : INTENTS;
  const [intent, setIntent] = useState<Intent>(fromUrl ?? "general");
  // A link on the same page can change ?intent= without remounting the
  // form: follow it, while keeping any choice made in the select since.
  const [lastFromUrl, setLastFromUrl] = useState<Intent | null>(fromUrl);
  if (fromUrl !== lastFromUrl) {
    setLastFromUrl(fromUrl);
    if (fromUrl) setIntent(fromUrl);
  }
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "fallback">("idle");
  // The field the server refused: named in the message, marked and focused.
  const [invalid, setInvalid] = useState<"name" | "email" | "message" | null>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state === "sent") sentRef.current?.focus();
  }, [state]);
  const errorProps = (f: "name" | "email" | "message") =>
    state === "error" && invalid === f
      ? ({ "aria-invalid": true, "aria-describedby": "cf-error" } as const)
      : {};

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const fields = { intent, name, org, email, message };
    // A network failure, or a page left open across a deployment, rejects the
    // call: without this the button would stay on "Sending" for ever.
    const res = await sendEnquiry({ ...fields, company_website: website }).catch(
      () => ({ ok: false, reason: "failed" }) as const
    );
    if (res.ok) {
      setState("sent");
      return;
    }
    if (res.reason === "invalid") {
      const bad = !name.trim() ? "name" : message.trim() ? "email" : "message";
      setInvalid(bad);
      setState("error");
      document.getElementById(`cf-${bad}`)?.focus();
      return;
    }
    // Server side unavailable: hand the message to the visitor's mail client.
    // Say so on the page too: many office computers have no mail client set up.
    setState("fallback");
    window.location.href = (fr ? mailtoForFr : mailtoFor)(fields);
  }

  const field =
    "w-full rounded-lg px-4 py-3 text-sm bg-transparent outline-none transition-colors";
  const fieldStyle = {
    // 3:1 against the card: the frame is what shows where to type.
    border: "1px solid color-mix(in srgb, var(--text-primary) 46%, transparent)",
    color: "var(--text-primary)",
  } as const;
  const labelClass = "text-xs font-medium";
  const labelStyle = { color: "var(--text-secondary)" } as const;

  if (state === "sent") {
    return (
      <div ref={sentRef} tabIndex={-1} className="flex flex-col gap-3 outline-none" role="status">
        <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
          {w.sent}
        </p>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {w.reply}
        </p>
      </div>
    );
  }

  const orgLabel =
    intent === "datasheet" || intent === "simulation"
      ? w.orgPro
      : intent === "press"
        ? w.publication
        : w.org;

  return (
    <form onSubmit={submit} className="flex flex-col gap-3.5">
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} style={labelStyle} htmlFor="cf-intent">
          {w.about}
        </label>
        <select
          id="cf-intent"
          name="intent"
          className={field}
          style={fieldStyle}
          value={intent}
          onChange={(e) => setIntent(e.target.value as Intent)}
        >
          {intents.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} style={labelStyle} htmlFor="cf-name">
          {w.name}
        </label>
        <input
          id="cf-name"
          name="name"
          autoComplete="name"
          maxLength={200}
          className={field}
          style={fieldStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
          {...errorProps("name")}
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} style={labelStyle} htmlFor="cf-email">
          {w.email}
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          className={field}
          style={fieldStyle}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          {...errorProps("email")}
          required
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} style={labelStyle} htmlFor="cf-org">
          {orgLabel}
          {w.optional}
        </label>
        <input
          id="cf-org"
          name="organization"
          autoComplete="organization"
          maxLength={200}
          className={field}
          style={fieldStyle}
          value={org}
          onChange={(e) => setOrg(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} style={labelStyle} htmlFor="cf-message">
          {w.message}
        </label>
        <textarea
          id="cf-message"
          name="message"
          className={field}
          style={{ ...fieldStyle, resize: "vertical", minHeight: 120 }}
          placeholder={w.placeholder}
          maxLength={5000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          {...errorProps("message")}
          required
        />
      </div>
      {/* Honeypot: hidden from people, tempting to bots. */}
      <input
        className="hidden"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
      <button type="submit" className="btn-primary self-start" aria-disabled={state === "sending"}>
        {state === "sending" ? w.sending : w.send} <span aria-hidden>→</span>
      </button>
      {state === "error" && (
        <p id="cf-error" role="alert" className="text-xs" style={{ color: "var(--text-primary)" }}>
          {w.check(invalid ? w[invalid] : w.email)}
        </p>
      )}
      {state === "fallback" && (
        <p role="alert" className="text-sm" style={{ color: "var(--text-primary)" }}>
          {w.notSent}{" "}
          <a href={`mailto:${EMAIL}`} className="textlink">
            {EMAIL}
          </a>
          .
        </p>
      )}
      <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
        {w.reply} {w.orWrite} {EMAIL}.
      </p>
    </form>
  );
}
