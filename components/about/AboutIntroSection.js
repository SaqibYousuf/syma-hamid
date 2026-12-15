"use client";

import Image from "next/image";

// Jab image ready ho, bas yahan path daal dein, e.g. "/images/about/dr_syma_cutout.png"
// Best result ke liye: transparent PNG (cutout) ya aisi image jis ka background cream ho.
const PORTRAIT_SRC = "";

export default function AboutIntroSection() {
  return (
    <section className="relative w-full min-h-150 overflow-hidden bg-linear-to-br from-[#FBF4E8] via-[#F8EBD9] to-[#F3E2CB] sm:min-h-162.5 lg:min-h-175">
      {/* Soft light glow behind the content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.75),transparent_60%)]"
      />

      {/* Bottom-left green + cream ribbon */}
      <svg
        aria-hidden
        viewBox="0 0 520 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-28 w-65 sm:h-40 sm:w-95 lg:h-52 lg:w-130"
      >
        <path
          d="M0 70 C120 40 260 120 520 220 L0 220 Z"
          fill="#F1E3CF"
          stroke="#C9A25E"
          strokeWidth="1.5"
        />
        <path
          d="M0 120 C90 120 190 170 300 220 L0 220 Z"
          fill="#E9D8BE"
          opacity="0.9"
        />
        <path d="M0 160 C70 165 140 195 210 220 L0 220 Z" fill="#1F3A2B" />
      </svg>

      <div className="relative z-10 mx-auto grid min-h-150 w-full max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:min-h-162.5 sm:px-8 lg:min-h-175 lg:grid-cols-[60%_40%] lg:gap-4 lg:px-12 xl:px-14">
        {/* LEFT: content */}
        <div className="z-10">
          <h1 className="font-cormorant text-5xl font-medium leading-none text-[#1c2e22] sm:text-6xl lg:text-[80px]">
            About <span className="italic text-[#A67C3D]">Me</span>
          </h1>

          {/* Divider with diamond */}
          <div className="mt-4 mb-6 flex w-full  items-center gap-3 lg:max-w-95">
            <span className="h-px flex-1 bg-[#C9A25E]/70" />
            <span className="size-1.5 rotate-45 bg-[#C9A25E]" />
            <span className="h-px flex-1 bg-[#C9A25E]/70" />
          </div>

          <p className=" font-avenir text-base leading-7 text-[#1c2e22] lg:text-[17px] lg:leading-7.5">
            I have always been intrigued by the complexity of the human mind and the ways in which our experiences, beliefs and interpretations shape how we perceive ourselves and the world around us. As a Psychologist and Cognitive Reframe Expert, my work is centred on helping individuals recognise the patterns that influence their thoughts, emotions and behaviours, and reconsider the perspectives that may be limiting their growth. My approach is cognitive-based, conversational and present-focused, combining psychological insight with honest reflection and practical exploration. I believe meaningful change begins when we become willing to question what we have come to accept as familiar, understand what lies beneath our responses, and take a more conscious role in shaping our lives. My aim is not simply to help people navigate their difficulties, but to facilitate deeper self-understanding, greater awareness and the capacity to make more intentional choices.
          </p>

          {/* Credentials pill */}

          <div className="mt-8 flex max-w-120 items-center gap-3 lg:mt-10">
            <span className="h-px flex-1 bg-[#C9A25E]/60" />
            <span className="rounded-full border border-[#C9A25E] bg-[#FBF4E8]/70 px-5 py-1 font-cormorant text-lg italic text-[#1c2e22] sm:text-xl">
              Professional Credentials
            </span>
            <span className="h-px flex-1 bg-[#C9A25E]/60" />
          </div>

          <div className="max-sm:flex max-sm:flex-col max-sm:w-1/2">
            {/* Credentials */}
            <div className="mt-6 flex max-sm:flex-wrap max-w-120 items-stretch justify-center max-sm:justify-start gap-6 sm:gap-8">
              <div className="flex flex-col justify-center">
                <p className="font-cormorant text-2xl font-semibold leading-tight text-[#1c2e22] sm:text-[28px]">
                  Psy.D
                </p>
                <p className="font-cormorant text-sm italic text-[#1c2e22]/80 sm:text-base">
                  Doctor in Psychology
                  <br />
                  US
                </p>
              </div>

              <span className="w-px bg-[#C9A25E]/60 max-sm:hidden" />
              <div>
                <p className="font-cormorant text-2xl font-semibold leading-tight text-[#1c2e22] sm:text-[28px]">
                  Licensed NLP
                  <br />
                  Practitioner
                </p>
                <p className="font-cormorant text-sm italic text-[#1c2e22]/80 sm:text-base">
                  UK
                </p>
              </div>
            </div>
          </div>

        </div>
   

<div className="relative w-full h-full">
  <div className="absolute top-8 right-0 
    w-[100%] aspect-square rounded-full
    border border-[#C5A66A]
    bg-gradient-to-br from-[#F8EBDD] to-[#EADCC8]"
    />
    </div>        {/* RIGHT: portrait slot with gold ring */}

      </div>
           {/* <div> */}


          <Image
            src={'/images/about/QA3_7221.png'}
            alt="Dr. Syma Hamid"
            width={3000}
            height={3500}
            // fill
            // priority
            // sizes="(min-width: 1024px) 460px, 340px"
            className="object-contain z-10 object-bottom absolute bottom-0 right-0 md:w-auto md:h-full w-[60%]"
          />

        {/* </div> */}
      {/* <div className="order-1 flex justify-center lg:order-2 lg:justify-end absolute right-0 bottom-0">
        <div className="relative aspect-4/5 w-1/2 sm:w-85 lg:w-115"> */}
      {/* Gold circle */}

      {/* </div> */}
      {/* </div> */}
    </section>
  );
}