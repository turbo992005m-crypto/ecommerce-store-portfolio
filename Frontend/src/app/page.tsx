"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowUp, Check } from "lucide-react";
import { Oswald, Inter, Bodoni_Moda } from "next/font/google";

const display = Oswald({ subsets: ["latin"], weight: ["500", "700"] });
const body = Inter({ subsets: ["latin"] });
// Wordmark font: high-contrast fashion serif, italic
const logoFont = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["italic"],
});

// ---------------- Data ----------------

const slides = [
  {
    id: 1,
    title: "Black, white, and everything you need",
    copy: "The 2016 collection for women and men. Clean cuts, honest fabrics, from $65.",
    cta: "Shop the collection",
    image:
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1800&q=80&auto=format&fit=crop",
    position: "50% 50%",
  },
  {
    id: 2,
    title: "Built for every day",
    copy: "Oversized tees, straight-leg denim and easy layers. Up to 30% off selected pieces.",
    cta: "Shop the sale",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1800&q=80&auto=format&fit=crop",
    position: "50% 50%",
  },
  // ---- new slides: people wearing black & white ----
  {
    id: 3,
    title: "The black coat edit",
    copy: "Tailored coats and straight trousers in black. Made to wear all season.",
    cta: "Shop women",
    image:
      "https://images.unsplash.com/photo-1592833578500-1082e18665a3?w=1800&q=80&auto=format&fit=crop",
    position: "50% 25%",
  },
  {
    id: 4,
    title: "Sharp, not stiff",
    copy: "Easy blazers and relaxed trousers that work from the office to the evening.",
    cta: "Shop men",
    image:
      "https://images.unsplash.com/photo-1620122830785-a18b43585b44?w=1800&q=80&auto=format&fit=crop",
    position: "50% 25%",
  },
];

// Billboard messages (scrolling ticker) — edit freely
const billboard = [
  "Free shipping over $100",
  "New season collection",
  "Up to 30% off",
  "Free returns within 30 days",
  "New arrivals every week",
];

const categoryCards = [
  {
    id: 1,
    title: "The 2016 Edit",
    description: "Women's and men's essentials, now on sale",
    cta: "Shop the edit",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&h=1200&fit=crop",
    span: "md:col-span-5 md:row-span-2 h-[420px] md:h-auto",
  },
  {
    id: 2,
    title: "Finishing touches",
    description: "Bags, belts and caps that complete the look",
    cta: "Shop accessories",
    image:
      "https://images.unsplash.com/photo-1521119989659-a83eee488004?w=1400&h=800&fit=crop",
    span: "md:col-span-7 h-[300px]",
  },
  {
    id: 3,
    title: "Just landed",
    description: "This week's newest pieces, while sizes last",
    cta: "Shop new arrivals",
    image:
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1400&h=800&fit=crop",
    span: "md:col-span-7 h-[300px]",
  },
];

const lookbook = [
  {
    id: 1,
    title: "Winter layers",
    copy: "Wool, brushed cotton and sharp tailoring for the coldest mornings.",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=1000&h=1200&fit=crop",
  },
  {
    id: 2,
    title: "Raw denim",
    copy: "Heavyweight selvedge that softens and fits better with every wear.",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1000&h=1200&fit=crop",
  },
  {
    id: 3,
    title: "Footwear",
    copy: "Leather boots and everyday sneakers.",
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=1000&h=1200&fit=crop",
  },
];

// Brand icons as inline SVG (lucide-react no longer ships them)
const socials = [
  {
    label: "Instagram",
    svg: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    svg: (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "X",
    svg: (
      <svg
        viewBox="0 0 24 24"
        width="17"
        height="17"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    svg: (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
];

// Wordmark: italic high-contrast serif, the classic fashion-house look
function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`${logoFont.className} inline-block font-extrabold italic leading-none tracking-[-0.03em] ${className}`}
    >
      Mono
    </span>
  );
}

const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

// Floating back-to-top: a ring that fills as you scroll, arrow loops on hover.
// mix-blend-difference keeps it visible on both black and white areas.
function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      setVisible(window.scrollY > 600);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const R = 28;
  const C = 2 * Math.PI * R;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={`Back to top, ${Math.round(progress * 100)}% scrolled`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full text-white mix-blend-difference transition-all duration-500 ease-out motion-reduce:transition-none md:bottom-8 md:right-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      {/* progress ring */}
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="32"
          cy="32"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="2"
        />
        <circle
          cx="32"
          cy="32"
          r={R}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - progress)}
        />
      </svg>

      {/* inner disc fills on hover */}
      <span
        aria-hidden="true"
        className="absolute inset-[6px] scale-75 rounded-full bg-white opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
      />

      {/* arrow: exits up, a second one enters from below */}
      <span
        aria-hidden="true"
        className="relative h-5 w-5 overflow-hidden text-white transition-colors duration-300 group-hover:text-black"
      >
        <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-5 motion-reduce:transition-none">
          <span className="flex h-5 w-5 items-center justify-center">
            <ArrowUp size={20} />
          </span>
          <span className="flex h-5 w-5 items-center justify-center">
            <ArrowUp size={20} />
          </span>
        </span>
      </span>
    </button>
  );
}

// Overlay scroll indicator: floats above the content (no reserved gutter, so
// no empty strip), fades out smoothly when idle, and can be dragged.
function ScrollIndicator() {
  const thumbRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const dragging = useRef<{ startY: number; startScroll: number } | null>(null);
  const hovering = useRef(false);
  const [visible, setVisible] = useState(false);

  const scheduleHide = useCallback(() => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!dragging.current && !hovering.current) setVisible(false);
    }, 900);
  }, []);

  const reveal = useCallback(() => {
    setVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  const layout = useCallback(() => {
    const el = thumbRef.current;
    if (!el) return;
    const vh = window.innerHeight;
    const total = document.documentElement.scrollHeight;
    const max = total - vh;
    if (max <= 0) {
      el.style.display = "none";
      return;
    }
    el.style.display = "";
    const h = Math.max(56, (vh / total) * vh);
    const y = (window.scrollY / max) * (vh - h);
    el.style.height = `${h}px`;
    el.style.transform = `translateY(${y}px)`;
  }, []);

  useEffect(() => {
    layout();
    const onScroll = () => {
      layout();
      reveal();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    const ro = new ResizeObserver(layout); // images loading change page height
    ro.observe(document.body);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      ro.disconnect();
      clearTimeout(hideTimer.current);
    };
  }, [layout, reveal]);

  return (
    <div
      aria-hidden="true"
      onPointerEnter={() => {
        hovering.current = true;
        setVisible(true);
        clearTimeout(hideTimer.current);
      }}
      onPointerLeave={() => {
        hovering.current = false;
        scheduleHide();
      }}
      className="group fixed right-0 top-0 z-[60] hidden h-screen w-4 mix-blend-difference [@media(pointer:fine)]:block"
    >
      <div
        ref={thumbRef}
        onPointerDown={(e) => {
          e.preventDefault();
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = {
            startY: e.clientY,
            startScroll: window.scrollY,
          };
          clearTimeout(hideTimer.current);
          setVisible(true);
        }}
        onPointerMove={(e) => {
          if (!dragging.current) return;
          const vh = window.innerHeight;
          const total = document.documentElement.scrollHeight;
          const h = e.currentTarget.offsetHeight;
          const ratio = (total - vh) / (vh - h);
          window.scrollTo({
            top:
              dragging.current.startScroll +
              (e.clientY - dragging.current.startY) * ratio,
          });
        }}
        onPointerUp={() => {
          dragging.current = null;
          scheduleHide();
        }}
        onPointerCancel={() => {
          dragging.current = null;
          scheduleHide();
        }}
        className={`absolute right-[3px] top-0 w-[3px] cursor-grab touch-none rounded-full bg-white transition-[width,opacity] duration-500 ease-out active:cursor-grabbing group-hover:w-[6px] motion-reduce:transition-none ${
          visible ? "opacity-70" : "opacity-0"
        }`}
      />
    </div>
  );
}

// ---------------- Page ----------------

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [active, setActive] = useState(0);
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const t = setInterval(
      () => setCurrent((p) => (p + 1) % slides.length),
      6000,
    );
    return () => clearInterval(t);
  }, [current]);

  const slide = slides[current];
  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent((p) => (p + 1) % slides.length);

  return (
    <div id="top" className={`${body.className} w-full bg-white text-black`}>
      {/* ---------- Native scrollbar hidden; custom overlay indicator below ---------- */}
      <style>{`
        html {
          background: #000; /* no white flash on overscroll */
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none;
        }
        html::-webkit-scrollbar,
        body::-webkit-scrollbar {
          display: none; /* Chrome, Edge, Safari */
        }
      `}</style>

      {/* ---------- Hero: full-bleed photo, type over image ---------- */}
      <section className="relative h-[94svh] min-h-[560px] w-full overflow-hidden bg-black text-white">
        <img
          key={slide.id}
          src={slide.image}
          alt=""
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          style={{ objectPosition: slide.position }}
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />

        {/* transparent nav over the photo */}
        <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
          <a href="#top" aria-label="Mono home" className={ring}>
            <Logo className="text-4xl" />
          </a>
          <nav className="hidden gap-8 text-sm font-medium md:flex">
            {["New in", "Women", "Men", "Accessories", "Sale"].map((l) => (
              <a
                key={l}
                href="#"
                className={`hover:underline underline-offset-8 ${ring}`}
              >
                {l}
              </a>
            ))}
          </nav>
          <a
            href="#"
            className={`text-sm font-medium hover:underline underline-offset-8 ${ring}`}
          >
            Cart (0)
          </a>
        </header>

        <div className="absolute bottom-0 left-0 right-0 z-10 flex flex-col gap-8 px-6 pb-10 md:flex-row md:items-end md:justify-between md:px-12 md:pb-14">
          <div aria-live="polite" className="max-w-4xl">
            <h1
              className={`${display.className} text-[2.75rem] font-bold uppercase leading-[0.95] md:text-[6.5rem]`}
            >
              {slide.title}
            </h1>
            <p className="mt-4 text-base text-white/85 md:text-lg">
              {slide.copy}
            </p>
          </div>

          <div className="flex flex-col items-start gap-6 md:items-end">
            <button
              className={`group inline-flex items-center gap-2 bg-white px-8 py-4 text-sm font-semibold text-black transition-colors hover:bg-black hover:text-white hover:ring-1 hover:ring-white ${ring}`}
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full motion-reduce:transition-none">
                  {slide.cta}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block transition-transform duration-300 ease-out group-hover:-translate-y-full motion-reduce:transition-none"
                >
                  {slide.cta}
                </span>
              </span>
            </button>
            <div className="flex items-center gap-4 text-sm">
              <button
                onClick={prev}
                aria-label="Previous slide"
                className={`hover:opacity-60 ${ring}`}
              >
                <ChevronLeft size={22} />
              </button>
              <span className="tabular-nums">
                {current + 1} / {slides.length}
              </span>
              <button
                onClick={next}
                aria-label="Next slide"
                className={`hover:opacity-60 ${ring}`}
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Moving billboard (ticker) ---------- */}
      <section
        aria-label="Promotions"
        className="mono-marquee overflow-hidden bg-black text-white motion-reduce:overflow-x-auto"
      >
        <style>{`
          @keyframes mono-marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .mono-marquee-track {
            display: flex;
            width: max-content;
            animation: mono-marquee 50s linear infinite;
          }
          .mono-marquee:hover .mono-marquee-track,
          .mono-marquee:focus-within .mono-marquee-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .mono-marquee-track { animation: none; }
          }
        `}</style>

        {/* soft fade on both edges */}
        <div
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
          }}
        >
          <div className="mono-marquee-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex flex-shrink-0 items-center"
              >
                {billboard.map((text) => (
                  <li key={text} className="flex items-center">
                    <span className="whitespace-nowrap px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] md:px-12 md:py-5">
                      {text}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`${logoFont.className} text-xl font-extrabold italic leading-none text-white/50`}
                    >
                      Mono
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Editorial category grid ---------- */}
      <section className="bg-black px-6 pb-8 pt-16 text-white md:px-12 md:pb-12 md:pt-24">
        <div className="mx-auto grid max-w-[1400px] gap-4 md:grid-cols-12 md:auto-rows-[300px]">
          {categoryCards.map((c) => (
            <a
              key={c.id}
              href="#"
              className={`group relative block overflow-hidden bg-neutral-200 ${c.span} ${ring}`}
            >
              <img
                src={c.image}
                alt={c.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white transition-transform duration-500 ease-out group-hover:-translate-y-12 group-focus-visible:-translate-y-12 motion-reduce:transition-none">
                <h3
                  className={`${display.className} text-3xl font-bold uppercase`}
                >
                  {c.title}
                </h3>
                <p className="text-sm text-white/80">{c.description}</p>
              </div>
              {/* label bar slides up from the bottom edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 flex h-12 translate-y-full items-center justify-center bg-white px-6 text-sm font-semibold text-black transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              >
                {c.cta}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ---------- Lookbook: big type rows + sticky image ---------- */}
      <section className="bg-black px-6 py-16 text-white md:px-12 md:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-2">
          <ul>
            {lookbook.map((item, i) => (
              <li
                key={item.id}
                className="border-t border-white/25 last:border-b"
              >
                <a
                  href="#"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group block py-8 transition-opacity md:py-12 ${ring} ${
                    active === i ? "opacity-100" : "md:opacity-40"
                  }`}
                >
                  {/* mobile image */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="mb-5 h-64 w-full object-cover md:hidden"
                  />
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h2
                        className={`${display.className} text-5xl font-bold uppercase leading-none md:text-7xl`}
                      >
                        {item.title}
                      </h2>
                      <p className="mt-3 text-sm text-white/70">{item.copy}</p>
                    </div>
                    {/* tag slides up; centered on the title line (72px line / 48px tag) */}
                    <span
                      aria-hidden="true"
                      className="relative hidden h-12 flex-shrink-0 overflow-hidden md:mt-3 md:block"
                    >
                      <span className="flex h-12 translate-y-full items-center justify-center bg-white px-8 text-sm font-semibold text-black transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none">
                        Shop now
                      </span>
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="relative hidden md:block">
            <div className="sticky top-12 h-[640px] overflow-hidden">
              {lookbook.map((item, i) => (
                <img
                  key={item.id}
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    active === i ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="relative isolate overflow-hidden bg-black text-white">
        {/* background photo + dark overlay for readable text */}
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1800&q=70&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/85 to-black" />

        <div className="mx-auto max-w-[1280px] px-6 pb-8 pt-16 md:px-12 md:pt-24">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Brand + newsletter */}
            <div className="lg:col-span-5">
              <a
                href="#top"
                aria-label="Mono home"
                className={`inline-block ${ring}`}
              >
                <Logo className="text-7xl md:text-8xl" />
              </a>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-neutral-300">
                Everyday essentials for everyone. Join the list and get 10% off
                your first order.
              </p>

              {subscribed ? (
                <div
                  role="status"
                  className="mt-7 flex max-w-md items-start gap-3 border border-white/30 bg-white/10 p-4"
                >
                  <Check size={20} className="mt-0.5 flex-shrink-0" />
                  <p className="text-sm">
                    You're in. Check your inbox for your 10% off code.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="mt-7 max-w-md"
                >
                  <label
                    htmlFor="footer-email"
                    className="mb-2 block text-sm font-medium"
                  >
                    Email address
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      id="footer-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="name@example.com"
                      className="w-full flex-1 border border-white/40 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-neutral-400 focus:border-white focus:outline-none focus:ring-1 focus:ring-white"
                    />
                    <button
                      type="submit"
                      className="bg-white px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Subscribe
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-neutral-400">
                    No spam. Unsubscribe anytime.
                  </p>
                </form>
              )}

              <div className="mt-8 flex gap-3">
                {socials.map(({ label, svg }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center border border-white/30 transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {svg}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3 lg:col-span-7 lg:pl-12"
            >
              {[
                {
                  title: "Shop",
                  links: ["New in", "Women", "Men", "Accessories", "Sale"],
                },
                {
                  title: "Help",
                  links: [
                    "Shipping",
                    "Returns",
                    "Size guide",
                    "Track order",
                    "FAQ",
                  ],
                },
                {
                  title: "Company",
                  links: ["About us", "Careers", "Stockists", "Contact"],
                },
              ].map((col) => (
                <div key={col.title}>
                  <h3 className="mb-5 font-semibold">{col.title}</h3>
                  <ul className="space-y-3">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a
                          href="#"
                          className={`inline-block py-0.5 text-neutral-300 underline-offset-4 transition-colors hover:text-white hover:underline ${ring}`}
                        >
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 flex flex-col gap-8 border-t border-white/20 pt-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-4 text-xs text-neutral-400 sm:flex-row sm:items-center sm:gap-8">
              <p>© 2016 Mono. All rights reserved.</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {["Privacy", "Terms", "Cookies"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className={`inline-block py-1 transition-colors hover:text-white hover:underline underline-offset-4 ${ring}`}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul
              aria-label="Accepted payment methods"
              className="flex flex-wrap gap-2"
            >
              {["Visa", "Mastercard", "PayPal", "Apple Pay"].map((m) => (
                <li
                  key={m}
                  className="flex h-9 items-center border border-white/25 px-3 text-[11px] font-semibold tracking-wide text-neutral-200"
                >
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>

      <BackToTop />
      <ScrollIndicator />
    </div>
  );
}
