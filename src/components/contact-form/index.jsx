"use client";

import Icon from "@/components/icon";
import { site, whatsappLink } from "@/data/site";

const field = "mt-2 w-full rounded-lg border-2 border-line bg-surface px-4 py-3 text-ink focus:border-brand focus:outline-none";
const button = "inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full px-6 font-semibold whitespace-nowrap transition-colors";

export default function ContactForm({ topics, labels }) {
  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = data.get("topic");
    const text = `${labels.greeting} ${data.get("name")}.\n${labels.topic}: ${topic}\n\n${data.get("message")}`;

    if (event.nativeEvent.submitter?.value === "email") {
      window.location.assign(`mailto:${site.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(text)}`);
    } else {
      window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="font-semibold">
          {labels.name}
          <input name="name" required autoComplete="name" className={`${field} font-normal`} />
        </label>
        <label className="font-semibold">
          {labels.topic}
          <select name="topic" className={`${field} h-13 font-normal`}>
            {[...topics, labels.other].map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
        </label>
      </div>
      <div>
        <label htmlFor="message" className="font-semibold">
          {labels.message}
        </label>
        <textarea id="message" name="message" required rows={6} aria-describedby="message-hint" className={field} />
        <p id="message-hint" className="mt-1 text-sm text-muted">
          {labels.messageHint}
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" className={`${button} bg-brand text-on-brand hover:bg-ink hover:text-bg`}>
          <Icon name="chat" />
          {labels.viaWhatsapp}
        </button>
        <button type="submit" value="email" className={`${button} border-2 border-ink/20 hover:border-ink`}>
          <Icon name="mail" />
          {labels.viaEmail}
        </button>
      </div>
    </form>
  );
}
