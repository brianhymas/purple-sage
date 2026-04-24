"use client";

import { useState, FormEvent } from "react";
import { Send, Check } from "lucide-react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-sage-200 bg-white p-10 shadow-sm text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-sage-100 text-sage-800">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-sage-900">Message sent</h2>
        <p className="mt-2 text-sage-700">
          We&apos;ll get back to you within one business day. Prototype: in
          production this wires to email or a CRM.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-sage-200 bg-white p-6 shadow-sm space-y-4"
    >
      <h2 className="text-xl font-bold text-sage-900">Send a Message</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-sage-800">Name</span>
          <input
            type="text"
            required
            className="mt-1 block w-full rounded-md border border-sage-300 bg-white px-3 py-2 text-sage-900 shadow-sm focus:border-sage-600 focus:outline-none focus:ring-1 focus:ring-sage-600"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-sage-800">Email</span>
          <input
            type="email"
            required
            className="mt-1 block w-full rounded-md border border-sage-300 bg-white px-3 py-2 text-sage-900 shadow-sm focus:border-sage-600 focus:outline-none focus:ring-1 focus:ring-sage-600"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-sage-800">Topic</span>
        <select className="mt-1 block w-full rounded-md border border-sage-300 bg-white px-3 py-2 text-sage-900 shadow-sm focus:border-sage-600 focus:outline-none focus:ring-1 focus:ring-sage-600">
          <option>Tee time question</option>
          <option>Tournament / outing</option>
          <option>Instruction</option>
          <option>Resident feedback or suggestion</option>
          <option>General</option>
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-medium text-sage-800">Message</span>
        <textarea
          rows={5}
          required
          className="mt-1 block w-full rounded-md border border-sage-300 bg-white px-3 py-2 text-sage-900 shadow-sm focus:border-sage-600 focus:outline-none focus:ring-1 focus:ring-sage-600"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-sage-700 px-5 py-2.5 font-semibold text-cream hover:bg-sage-800"
      >
        <Send className="h-4 w-4" />
        Send Message
      </button>
    </form>
  );
}
