"use client";

import { useState } from "react";

const apiUrl = "/api/v1";

async function parseJsonResponse(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

export function SubscribeForm() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(`${apiUrl}/newsletter`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: form.get("email") }),
      });
      const payload = await parseJsonResponse(response);
      if (!response.ok) {
        throw new Error(
          payload.error?.message ?? "Subscription failed. Please try again.",
        );
      }
      setStatus("success");
      setMessage(payload.message ?? "Subscription successful");
      formElement.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error.message);
    }
  }

  return (
    <section
      id="newsletter"
      className="newsletter-section mt-24 px-4 py-12 text-center md:mt-28 md:py-16"
    >
      <div className="mx-auto max-w-2xl">
        <p className="section-eyebrow justify-center text-black/60">
          Weekly Running Fuel
        </p>
        <h2 className="mt-2 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
          Subscribe to the Running Vision newsletter
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-black/70">
          Artikel, gear picks, video, dan playlist pilihan. Ringkas, relevan,
          dan dibuat untuk pelari yang ingin terus bergerak.
        </p>
      </div>
      <form
        onSubmit={submit}
        aria-busy={status === "loading"}
        className="mx-auto mt-7 flex max-w-xl flex-col overflow-hidden rounded-full bg-white shadow-[0_18px_55px_rgb(0_0_0/0.14)] sm:h-14 sm:flex-row"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          disabled={status === "loading"}
          placeholder="Enter your email here..."
          className="h-12 min-w-0 flex-1 border-0 bg-white px-5 text-sm outline-none sm:h-auto"
        />
        <button
          disabled={status === "loading"}
          className="h-12 bg-ink px-7 font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-neutral-800 hover:shadow-md disabled:opacity-60 sm:h-auto sm:w-40 sm:px-3"
        >
          {status === "loading"
            ? "Sending..."
            : status === "success"
              ? "Subscribed"
              : "Subscribe ->"}
        </button>
      </form>
      {status === "error" && (
        <p className="mt-3 text-sm font-semibold leading-relaxed text-red-700" role="alert">
          {message}
        </p>
      )}
      {status === "success" && (
        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#333]" role="status">
          {message}
        </p>
      )}
    </section>
  );
}