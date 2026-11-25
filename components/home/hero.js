import Image from "next/image";
import Link from "next/link";
import React from "react";
import Container from "../constants/container";
import { ArrowRight } from "lucide-react";
import { BOOKING_HREF } from "../constants/site-links";

function Hero() {
  return (
    <section className="relative flex min-h-[100vh] w-full items-center ">
      <Image
        src="/images/hero-bg.png"
        alt="Dr. Syma Hamid"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center] lg:object-center"
      />
      {/* Keeps text readable on smaller screens where the photo sits behind it */}
      <div className="absolute inset-0 bg-linear-to-r from-[#FBF8F3]/95 via-[#FBF8F3]/80 to-[#FBF8F3]/10 lg:hidden" />

      <div className="relative w-full">
        <Container className="py-12 lg:py-16 xl:py-20">
          <div className="flex w-full max-w-[752px] flex-col items-start gap-4 py-2 sm:gap-[22px] lg:max-w-[600px] xl:max-w-[752px]">
            <h1 className=" font-cormorant text-3xl text-[#1c2e22] font-semibold leading-[1.05] capitalize sm:text-5xl lg:text-[80px] lg:leading-21">
              Deeper insight.<br/> Lasting change
            </h1>
            <h1 className="font-avenir text-[20px] font-medium leading-9 tracking-normal text-[#1c2e22]">
              Real change begins within
            </h1>
            <p className="font-avenir text-[#1c2e22] text-[16px] font-normal">
              Gravitate towards authenticity, transform what no longer serves you
            </p>
            <Link
              href={BOOKING_HREF}
              className="flex items-center justify-center gap-[10px] rounded-2xl bg-[#223329] px-6 py-3 font-cormorant text-lg font-semibold leading-[32px] text-white transition-colors hover:bg-[#1C2E22]"
            >
             Begin your journey <ArrowRight />
            </Link>
          </div>
        </Container>
      </div>
{/* 
      <div className="absolute right-[2%] hidden border-b border-[#D4A453] xl:block">
        <p className="font-cormorant text-[48px] font-medium italic leading-[55px] text-[#FAF6EF]">
          Real change <br />
          begins within
        </p>
      </div> */}
    </section>
  );
}

export default Hero;
