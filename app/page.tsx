"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Outfit, Inter } from "next/font/google";

const display = Outfit({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

const WHATSAPP_NUMBER = "9363173781"; // Replace with your number

/* ------------------------------------------------------------------ */
/* CONTENT                                                             */
/* ------------------------------------------------------------------ */

const samples = [
  {
    tab: "Articles",
    title: "A rough draft, rewritten",
    note: "Grammar fixed, meaning kept, tone made professional.",
    before: "Our company provide best services and we are helping business to grow with our solution.",
    after:
      "Our company provides professional services that help businesses grow through practical, effective solutions.",
  },
  {
    tab: "Blog & SEO",
    title: "A headline that earns the click",
    note: "Clearer promise, natural keywords, specific reader.",
    before: "Why businesses need a professional website",
    after:
      "How a Professional Website Helps Small Businesses Build Trust and Reach More Customers",
  },
  {
    tab: "Product copy",
    title: "From a feature to a benefit",
    note: "Says what the product does for the buyer.",
    before: "This bottle is good and keeps water cold.",
    after:
      "Enjoy refreshing drinks wherever you go with a reusable insulated bottle designed to keep your beverages cold for longer.",
  },
  {
    tab: "Website copy",
    title: "A homepage line that says what you do",
    note: "Specific positioning in a single sentence.",
    before: "We are a company doing many digital services.",
    after: "Smart digital solutions for businesses ready to grow.",
  },
];

const writingTypes = [
  "Articles and features",
  "SEO blog posts",
  "Website and landing page copy",
  "Product descriptions",
  "Case studies and white papers",
  "Newsletters and emails",
  "Editing and proofreading",
  "Reports and business documents",
];

const steps = [
  ["Share your brief", "Send your topic, draft or document and tell us who it is for."],
  ["Get a clear quote", "We confirm scope, price and delivery date before any work starts."],
  ["We write and review", "AI-assisted drafting, then a human edit for accuracy and tone."],
  ["Receive your final work", "Delivered in your preferred format, with revisions as agreed."],
];

const plans = [
  {
    name: "Proofreading",
    price: "₹499",
    detail: "Starting price",
    features: ["Grammar correction", "Spelling review", "Punctuation check"],
  },
  {
    name: "Article writing",
    price: "₹999",
    detail: "Up to 1,000 words",
    features: ["Researched and original", "Tone matched to your brand", "One revision included", "Human quality review"],
    featured: true,
  },
  {
    name: "SEO blog content",
    price: "₹1,499",
    detail: "Starting price",
    features: ["Keyword-informed structure", "Optimised headings", "Meta title and description", "Human quality review"],
  },
];

const faqs = [
  [
    "Do you use AI to write?",
    "We use AI-assisted tools where they help, then a person edits every piece for accuracy, readability and tone before it reaches you.",
  ],
  [
    "Can you write on topics I know better than you?",
    "Yes. Share your notes, links or a short call summary and we write from your material, then check the facts with you.",
  ],
  [
    "How do I get a quotation?",
    "Send the topic or document, the word count and your deadline through the form. We reply with scope, price and timeline.",
  ],
  [
    "Do you build websites and apps too?",
    "Yes. We build business websites and mobile or web apps. Each project is quoted individually after we understand what you need.",
  ],
  [
    "Can I request revisions?",
    "Yes. The number of revision rounds is agreed before the project starts.",
  ],
];

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Article writing");
  const [message, setMessage] = useState("");
  const [active, setActive] = useState(0);
  const [showAfter, setShowAfter] = useState(true);

  const sample = samples[active];

  function submitEnquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = [
      "Hello Orqenza Studio!",
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Project details: ${message}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`,
      "_blank",
    );
  }

  return (
    <main
      className={`${display.variable} ${body.variable} min-h-screen overflow-x-hidden bg-[#00011A] text-[#F2F2FA] antialiased`}
      style={{ fontFamily: "var(--font-body), system-ui, sans-serif" }}
    >
      {/* One orchestrated moment: the hero redline marks itself up on load. */}
      <style>{`
        .serif { font-family: var(--font-display), Georgia, serif; }
        @keyframes strike { from { background-size: 0% 2px; } to { background-size: 100% 2px; } }
        @keyframes mark { from { background-size: 0% 100%; } to { background-size: 100% 100%; } }
        .btn-grad { border-radius: 9999px; background-image: linear-gradient(100deg, #A63CFF 0%, #2F3BFF 55%, #00B8FF 100%); transition: filter .2s, transform .2s; }
        .btn-grad:hover { filter: brightness(1.12); }
        .grad-text { background-image: linear-gradient(100deg, #B14BFF, #4D63FF 50%, #19D3FF); -webkit-background-clip: text; background-clip: text; color: transparent; }
        .redline {
          background: linear-gradient(#F2705E, #F2705E) no-repeat 0 55% / 100% 2px;
          animation: strike 0.9s 0.6s ease-out both;
          color: #9A9CC0;
        }
        .highlight {
          background: linear-gradient(rgba(77,99,255,0.45), rgba(25,211,255,0.35)) no-repeat 0 85% / 100% 42%;
          animation: mark 0.9s 1.5s ease-out both;
        }
        @media (prefers-reduced-motion: reduce) {
          .redline, .highlight { animation: none; }
        }
        a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible, summary:focus-visible {
          outline: 2px solid #19D3FF; outline-offset: 3px;
        }
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#00011A]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" aria-label="Orqenza Studio home" className="flex items-center gap-3">
            <Image src="./orqenza-emblem.png" alt="" width={40} height={38} priority />
            <span className="serif text-xl font-semibold tracking-tight">
              Orqenza <span className="text-sm font-normal tracking-[0.2em] text-[#7B6BFF]">STUDIO</span>
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-[#B4B6D6] md:flex">
            <a href="#writing" className="hover:text-white">Writing</a>
            <a href="#samples" className="hover:text-white">Samples</a>
            <a href="#build" className="hover:text-white">Web &amp; apps</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
          </div>
          <a
            href="#contact"
            className="rounded-full btn-grad px-5 py-2.5 text-sm font-semibold text-white"
          >
            Get a quote
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 lg:px-8 lg:pb-32 lg:pt-24">
        <div className="pointer-events-none absolute right-0 top-10 h-[420px] w-[420px] rounded-full bg-[#4D3BFF]/25 blur-[120px]" />

        <div className="relative grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="max-w-xl text-base text-[#9A9CC0]">
              Article writing and editing, backed by web and app development.
            </p>

            <h1 className="serif mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
              <span className="redline">Words that are fine.</span>
              <br />
              <span className="highlight">Words that work.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#B4B6D6]">
              We write articles, blogs and business copy that read clearly and
              hold attention. When you need the website or app to carry them, we
              build that too.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contact" className="btn-grad px-7 py-4 font-semibold text-white">
                Request a free sample
              </a>
              <a
                href="#samples"
                className="rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:bg-white/5"
              >
                See before and after
              </a>
            </div>

            <p className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#B4B6D6]">
              <span>Build</span><span className="h-1.5 w-1.5 rounded-full bg-[#A63CFF]" />
              <span>Automate</span><span className="h-1.5 w-1.5 rounded-full bg-[#A63CFF]" />
              <span>Grow</span>
            </p>
          </div>

          <div className="mx-auto w-full max-w-[340px] lg:max-w-none">
            <Image
              src="/orqenza-emblem.png"
              alt="Orqenza orbit emblem"
              width={700}
              height={655}
              priority
              className="h-auto w-full drop-shadow-[0_0_60px_rgba(77,59,255,0.45)]"
            />
          </div>
        </div>

        <ul className="relative mt-16 grid gap-3 border-t border-white/10 pt-8 text-sm text-[#B4B6D6] sm:grid-cols-3">
          <li>Every piece is reviewed by a person before delivery.</li>
          <li>Price and deadline agreed before work begins.</li>
          <li>Remote projects welcome, from one article to a full site.</li>
        </ul>
      </section>

      {/* WRITING (PRIORITY) */}
      <section id="writing" className="scroll-mt-20 border-y border-white/10 bg-[#06082A] px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="serif text-4xl font-medium leading-tight sm:text-5xl">
              Writing is what we do first, and best.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-[#B4B6D6]">
              Whether you have a rough draft or only a topic, we turn it into
              content that sounds like you on your best day. We keep your
              meaning, fix what gets in its way and make every line earn its
              place.
            </p>
            <a href="#contact" className="mt-8 inline-block border-b border-[#19D3FF] pb-1 text-[#19D3FF] hover:text-white">
              Tell us what you need written
            </a>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2">
            {writingTypes.map((t) => (
              <li key={t} className="border-b border-white/10 py-5 text-lg">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SAMPLES: interactive before/after */}
      <section id="samples" className="scroll-mt-20 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="serif max-w-2xl text-4xl font-medium leading-tight sm:text-5xl">
            See the difference one edit makes.
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-[#B4B6D6]">
            Pick a sample, then switch between the original and our version.
            These are self-created demonstrations, not client work.
          </p>

          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Writing samples">
            {samples.map((s, i) => (
              <button
                key={s.tab}
                role="tab"
                aria-selected={active === i}
                onClick={() => {
                  setActive(i);
                  setShowAfter(true);
                }}
                className={`rounded-full border px-5 py-2.5 text-sm transition ${
                  active === i
                    ? "border-transparent btn-grad font-semibold text-white"
                    : "border-white/15 text-[#B4B6D6] hover:border-white/40"
                }`}
              >
                {s.tab}
              </button>
            ))}
          </div>

          <div className="mt-8 grid overflow-hidden rounded-3xl border border-white/10 bg-[#0B0E33] lg:grid-cols-[1.4fr_0.6fr]">
            <div className="p-8 sm:p-12">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-[#9A9CC0]">{showAfter ? "Our version" : "Original"}</p>
                <button
                  onClick={() => setShowAfter((v) => !v)}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white/5"
                >
                  {showAfter ? "Show original" : "Show our version"}
                </button>
              </div>

              <p
                key={`${active}-${showAfter}`}
                className={`serif mt-8 text-3xl leading-snug sm:text-4xl ${
                  showAfter ? "text-[#F2F2FA]" : "text-[#9A9CC0] line-through decoration-[#F2705E] decoration-2"
                }`}
              >
                {showAfter ? sample.after : sample.before}
              </p>
            </div>

            <div className="border-t border-white/10 bg-[#06082A] p-8 lg:border-l lg:border-t-0 lg:p-10">
              <h3 className="serif text-xl font-medium">{sample.title}</h3>
              <p className="mt-3 text-sm leading-7 text-[#B4B6D6]">{sample.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* WEB & APPS */}
      <section id="build" className="scroll-mt-20 border-y border-white/10 bg-[#06082A] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="serif max-w-2xl text-4xl font-medium leading-tight sm:text-5xl">
            Need somewhere for your words to live?
          </h2>
          <p className="mt-5 max-w-xl leading-8 text-[#B4B6D6]">
            We also design and build the website or app that carries your
            content, so the writing and the product speak with one voice.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-white/10 bg-[#0B0E33] p-9">
              <h3 className="serif text-3xl font-medium">Website development</h3>
              <p className="mt-4 leading-8 text-[#B4B6D6]">
                Fast, mobile-friendly business sites and landing pages, written
                and built together so nothing is lost between copy and design.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#B4B6D6]">
                <li>Business and portfolio websites</li>
                <li>Landing pages and blogs</li>
                <li>Basic SEO set up from day one</li>
              </ul>
            </article>

            <article className="rounded-3xl border border-white/10 bg-[#0B0E33] p-9">
              <h3 className="serif text-3xl font-medium">App development</h3>
              <p className="mt-4 leading-8 text-[#B4B6D6]">
                Web and mobile apps for tools, bookings, dashboards and
                customer portals, scoped to what you actually need first.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-[#B4B6D6]">
                <li>Web apps and internal tools</li>
                <li>Mobile apps for Android and iOS</li>
                <li>Clear interface copy written in-house</li>
              </ul>
            </article>
          </div>

          <p className="mt-6 text-sm text-[#9A9CC0]">
            Web and app projects are quoted individually after a short conversation.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="scroll-mt-20 px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="serif text-4xl font-medium sm:text-5xl">How a project runs.</h2>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([title, description], i) => (
              <li key={title} className="border-t border-white/20 pt-6">
                <span className="serif text-4xl text-[#19D3FF]">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#B4B6D6]">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="scroll-mt-20 border-y border-white/10 bg-[#06082A] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <h2 className="serif text-4xl font-medium sm:text-5xl">Clear starting prices.</h2>
          <p className="mt-5 max-w-xl leading-8 text-[#B4B6D6]">
            Final quotes depend on word count, research needed and deadline.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`flex flex-col rounded-3xl border p-8 ${
                  plan.featured ? "border-[#6A5CFF] bg-[#6A5CFF]/[0.08]" : "border-white/10 bg-[#0B0E33]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rounded-full btn-grad px-3 py-1 text-xs font-semibold text-white">
                      Most requested
                    </span>
                  )}
                </div>
                <p className="serif mt-6 text-5xl font-medium">{plan.price}</p>
                <p className="mt-2 text-sm text-[#9A9CC0]">{plan.detail}</p>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-[#D3D5EC]">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-9 block rounded-full bg-[#F2F2FA] px-5 py-3 text-center font-semibold text-[#00011A] transition hover:bg-white"
                >
                  Get a quote
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-4 rounded-3xl border border-white/10 bg-[#0B0E33] p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold">Website or app project</h3>
              <p className="mt-1 text-sm text-[#B4B6D6]">Custom quote based on pages, features and timeline.</p>
            </div>
            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 text-center font-semibold transition hover:bg-white/5">
              Discuss your project
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="serif text-4xl font-medium">Common questions.</h2>
          <div className="mt-10">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-white/10 py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                  {q}
                  <span className="text-[#19D3FF] transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 leading-8 text-[#B4B6D6]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-20 border-t border-white/10 bg-[#06082A] px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
          <div>
            <h2 className="serif text-4xl font-medium leading-tight sm:text-5xl">
              Tell us what you need written, or built.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-[#B4B6D6]">
              Share your topic, draft or idea. We reply with a quote, a timeline
              and, for writing projects, a free sample on request.
            </p>
            <ul className="mt-10 space-y-3 text-sm text-[#B4B6D6]">
              <li>Reply within one business day (target)</li>
              <li>Remote projects welcome</li>
              <li>Your details open in WhatsApp for you to send</li>
            </ul>
          </div>

          <form
            onSubmit={submitEnquiry}
            className="space-y-5 rounded-3xl border border-white/10 bg-[#0B0E33] p-7 sm:p-9"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-[#D3D5EC]">Your name</label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/10 bg-[#00011A] px-4 py-4 placeholder:text-[#5F6290]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm text-[#D3D5EC]">Email address</label>
              <input
                id="email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/10 bg-[#00011A] px-4 py-4 placeholder:text-[#5F6290]"
              />
            </div>

            <div>
              <label htmlFor="service" className="mb-2 block text-sm text-[#D3D5EC]">What do you need?</label>
              <select
                id="service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#00011A] px-4 py-4"
              >
                <option>Article writing</option>
                <option>Article editing</option>
                <option>Proofreading</option>
                <option>Blog and SEO content</option>
                <option>Website or business copy</option>
                <option>Website development</option>
                <option>App development</option>
                <option>Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="details" className="mb-2 block text-sm text-[#D3D5EC]">Project details</label>
              <textarea
                id="details"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Topic, word count, deadline, or what you want built"
                className="w-full resize-none rounded-xl border border-white/10 bg-[#00011A] px-4 py-4 placeholder:text-[#5F6290]"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full btn-grad px-6 py-4 font-semibold text-white"
            >
              Send enquiry on WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <Image src="./orqenza-logo.png" alt="Orqenza Studio: Build, Automate, Grow" width={320} height={108} className="h-auto w-64" />
          </div>
          <p className="text-sm text-[#9A9CC0]">© 2026 Orqenza Studio. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}