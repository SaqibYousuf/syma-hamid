"use client";

import Image from "next/image";

// Image yahan rakhein: public/images/inner-alchemy/inner_alchemy_art.jpg
const ART_SRC = "/images/inner_alchemy_art.jpg";

const GOLD = "#B8893F";

const iconProps = {
  viewBox: "0 0 64 48",
  fill: "none",
  stroke: GOLD,
  strokeWidth: 1.6,
  strokeLinecap: "round",
  className: "h-10 w-14 sm:h-12 sm:w-16",
  "aria-hidden": true,
};

const features = [
  {
    label: ["Greater", "Self-Awareness"],
    icon: (
      <svg {...iconProps}>
        <ellipse cx="32" cy="41" rx="16" ry="5" />
        <ellipse cx="32" cy="31" rx="11" ry="4.5" />
        <ellipse cx="32" cy="22" rx="8" ry="4" />
        <ellipse cx="32" cy="14" rx="5" ry="3" />
      </svg>
    ),
  },
  {
    label: ["Pattern", "Clarity"],
    icon: (
      <svg {...iconProps}>
        <circle cx="32" cy="16" r="11" />
        <circle cx="24" cy="30" r="11" />
        <circle cx="40" cy="30" r="11" />
      </svg>
    ),
  },
  {
    label: ["Inner", "Realignment"],
    icon: (
      <svg {...iconProps}>
        <path d="M18 38a14 14 0 0 1 28 0" />
        <path d="M6 40h52" />
        <path d="M32 8v8M17 14l5 6M47 14l-5 6M8 26l8 3M56 26l-8 3" />
      </svg>
    ),
  },
  {
    label: ["Lasting", "Transformation"],
    icon: (
      <svg {...iconProps}>
        <path d="M32 24c-5-7-9-10-15-10-6 0-10 4-10 10s4 10 10 10c6 0 10-3 15-10 5-7 9-10 15-10 6 0 10 4 10 10s-4 10-10 10c-6 0-10-3-15-10Z" />
      </svg>
    ),
  },
];

export default function InnerAlchemySection() {
  return (
    <section className="relative w-full overflow-hidden bg-linear-to-br from-[#FBF3E6] via-[#F7E8D3] to-[#F1DFC6]">
      {/* Light rays from top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,255,255,0.8),transparent_55%)]"
      />

      {/* Art: left side on desktop */}
      <div className="absolute inset-y-0 left-0 hidden w-[36%] mask-[linear-gradient(to_right,black_72%,transparent_100%)] lg:block">
        <Image
          src={ART_SRC}
          alt=""
          fill
          priority
          sizes="36vw"
          className="object-cover object-left-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 lg:grid-cols-[36%_1fr]">
        {/* Art: top banner on mobile/tablet */}
        <div className="relative h-64 w-full mask-[linear-gradient(to_bottom,black_70%,transparent_100%)] sm:h-80 lg:hidden">
          <Image
            src={ART_SRC}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[20%_40%]"
          />
        </div>

        {/* Spacer column on desktop */}
        <div className="hidden lg:block" />

        {/* Content */}
        <div className="col-start-1 flex flex-col items-center px-5 pb-14 text-center sm:px-8 lg:col-start-2 lg:px-10 lg:py-16 xl:px-14">
          <h2 className="font-cormorant text-5xl font-medium leading-none text-[#14110c] sm:text-6xl lg:text-[84px]">
            Inner-<span className="italic">Alchemy</span>
          </h2>

          <div className="mt-4 flex w-full max-w-130 items-center gap-4">
            <span className="h-px flex-1 bg-[#C9A25E]" />
            <span className="font-cormorant text-lg font-semibold tracking-[0.5em] text-[#14110c] sm:text-2xl">
              SESSIONS
            </span>
            <span className="h-px flex-1 bg-[#C9A25E]" />
          </div>

          <div className="mt-4 flex w-full max-w-65 items-center gap-3">
            <span className="h-px flex-1 bg-[#C9A25E]/80" />
            <span className="size-2 rotate-45 bg-[#C9A25E]" />
            <span className="h-px flex-1 bg-[#C9A25E]/80" />
          </div>

          <p className="mt-6 font-cormorant text-2xl italic text-[#2b2218] sm:text-3xl">
            A Signature Transformational Experience
          </p>

          <p className="mt-5 max-w-150 font-cormorant text-lg font-medium leading-snug text-[#2b2218] sm:text-xl lg:text-[22px]">
            A focused, in-depth process to help you identify the root blocks,
            reframe limiting patterns and create real, lasting change from
            within.
          </p>

          {/* Benefits */}
          <ul className="mt-9 grid w-full max-w-160 grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-y-0">
            {features.map((f, i) => (
              <li
                key={f.label.join(" ")}
                className={`flex flex-col items-center border-[#C9A25E]/70 px-2 ${
                  i % 2 === 1 ? "border-l" : ""
                } ${i > 0 ? "sm:border-l" : "sm:border-l-0"}`}
              >
                {f.icon}
                <span className="mt-3 font-cormorant text-[13px] font-semibold uppercase leading-tight tracking-[0.12em] text-[#2b2218] sm:text-sm">
                  {f.label[0]}
                  <br />
                  {f.label[1]}
                </span>
              </li>
            ))}
          </ul>

          {/* Coming soon badge */}
          <div className="mt-10 w-full max-w-[700px] rounded-[28px]  bg-contain bg-no-repeat bg-center" style={{backgroundImage:"url('/images/coming_soon_plaque.png')"}}>
            <div className="rounded-3xl px-6 py-4 sm:py-5">
              <p className="font-cormorant text-3xl font-semibold tracking-[0.18em] text-[#EBCB8B] sm:text-5xl">
                  COMING SOON
              </p>
              <div className="mt-1 w-1/2 mx-auto flex items-center gap-3">
                <span className="h-px flex-1 bg-[#C9A25E]/70" />
                <span className="font-cormorant text-xl italic tracking-widest text-[#EBCB8B] sm:text-3xl">
                  IN 2027
                </span>
                <span className="h-px flex-1 bg-[#C9A25E]/70" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
