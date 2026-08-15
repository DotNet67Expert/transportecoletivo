"use client";

import { useState, type FormEvent } from "react";
import { siteConfig } from "@/lib/site";

export const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Contato pelo site — ${name}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nE-mail: ${email}\n\nMensagem:\n${message}`,
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 border border-line bg-paper/90 p-6">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold text-navy">
          Nome
        </label>
        <input
          id="name"
          name="name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full border border-line bg-sand px-3 py-2 text-ink outline-none focus:border-amber"
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-navy">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full border border-line bg-sand px-3 py-2 text-ink outline-none focus:border-amber"
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-navy">
          Mensagem
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder={`Os emails enviados por aqui, deverão ser direcionados para:\n\n${siteConfig.email}`}
          className="w-full resize-y border border-line bg-sand px-3 py-2 text-ink outline-none placeholder:text-muted focus:border-amber"
        />
      </div>
      <button
        type="submit"
        className="bg-navy px-5 py-3 font-display text-sm tracking-wide text-paper transition hover:bg-navy-soft"
      >
        Enviar mensagem
      </button>
      <p className="text-xs text-muted">
        O envio abre o aplicativo de e-mail do seu dispositivo (compatível com hospedagem
        estática).
      </p>
    </form>
  );
};
