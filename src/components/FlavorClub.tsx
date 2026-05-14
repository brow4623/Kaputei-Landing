"use client";

import { useState, useRef } from "react";
import { flavorClub, siteConfig } from "@/lib/content";
import { trackEvent } from "@/lib/analytics";

type FormState = "idle" | "loading" | "success" | "error";

export default function FlavorClub() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "loading" || state === "success") return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const consent = data.get("consent") === "on";
    if (!consent) {
      setErrorMsg("Please agree to receive marketing emails.");
      setState("error");
      return;
    }

    setState("loading");
    setErrorMsg("");
    trackEvent("promo_signup_started");

    const params = new URLSearchParams(window.location.search);

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          email: data.get("email"),
          whatsapp: data.get("whatsapp") || undefined,
          county: data.get("county") || undefined,
          favouriteCategory: data.get("favouriteCategory") || undefined,
          consentGiven: consent,
          consentVersion: flavorClub.consentVersion,
          utmSource: params.get("utm_source") ?? undefined,
          utmMedium: params.get("utm_medium") ?? undefined,
          utmCampaign: params.get("utm_campaign") ?? undefined,
          landingPageUrl: window.location.href,
          signupTimestamp: new Date().toISOString(),
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => ({}));
        throw new Error(json.error || "Signup failed");
      }

      setState("success");
      trackEvent("promo_signup_completed");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong.",
      );
      setState("error");
      trackEvent("promo_signup_failed");
    }
  }

  return (
    <section id="flavor-club" className="py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-warm rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative max-w-lg mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              {flavorClub.heading}
            </h2>
            <p className="text-foreground/60 text-base mb-8">
              {flavorClub.description}
            </p>

            {state === "success" ? (
              <div className="bg-brand/10 text-brand rounded-2xl p-6 animate-fade-in">
                <svg
                  className="w-10 h-10 mx-auto mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="font-semibold text-lg">
                  {flavorClub.successMessage}
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="space-y-4 text-left"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fc-firstName"
                      className="block text-sm font-medium text-foreground/70 mb-1"
                    >
                      First name *
                    </label>
                    <input
                      id="fc-firstName"
                      name="firstName"
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-warm-dark/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-sm"
                      placeholder="Your first name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fc-email"
                      className="block text-sm font-medium text-foreground/70 mb-1"
                    >
                      Email *
                    </label>
                    <input
                      id="fc-email"
                      name="email"
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-warm-dark/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-sm"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fc-whatsapp"
                      className="block text-sm font-medium text-foreground/70 mb-1"
                    >
                      WhatsApp number{" "}
                      <span className="text-foreground/40">(optional)</span>
                    </label>
                    <input
                      id="fc-whatsapp"
                      name="whatsapp"
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-warm-dark/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-sm"
                      placeholder="+254 7XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fc-county"
                      className="block text-sm font-medium text-foreground/70 mb-1"
                    >
                      County / Area{" "}
                      <span className="text-foreground/40">(optional)</span>
                    </label>
                    <input
                      id="fc-county"
                      name="county"
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-warm-dark/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-sm"
                      placeholder="e.g. Nairobi, Mombasa"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fc-category"
                    className="block text-sm font-medium text-foreground/70 mb-1"
                  >
                    Product category{" "}
                    <span className="text-foreground/40">(optional)</span>
                  </label>
                  <select
                    id="fc-category"
                    name="favouriteCategory"
                    className="w-full px-4 py-3 rounded-xl border border-warm-dark/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand text-sm text-foreground/70"
                  >
                    <option value="">Select a category</option>
                    {flavorClub.categoryOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="consent"
                    className="mt-1 h-4 w-4 rounded border-warm-dark/30 text-brand focus:ring-brand/30"
                  />
                  <span className="text-xs text-foreground/60 leading-relaxed">
                    {flavorClub.consentText}{" "}
                    <a
                      href={siteConfig.privacyPolicyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand"
                      onClick={() => trackEvent("privacy_policy_clicked")}
                    >
                      Privacy Policy
                    </a>
                  </span>
                </label>

                {state === "error" && errorMsg && (
                  <p className="text-sm text-accent font-medium bg-accent/10 rounded-xl px-4 py-2.5">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === "loading"}
                  className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl hover:bg-brand-dark transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {state === "loading" ? (
                    <>
                      <svg
                        className="w-4 h-4 animate-spin"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Joining...
                    </>
                  ) : (
                    "Join the Email List"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
