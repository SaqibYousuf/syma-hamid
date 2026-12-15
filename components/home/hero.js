import Image from "next/image";
import Link from "next/link";
import React from "react";
import Container from "../constants/container";
import { ArrowRight } from "lucide-react";
import { BOOKING_HREF } from "../constants/site-links";

function Hero() {
  return (
    <section className="relative flex min-h-[100vh] w-full items-center max-md:items-end">
      <Image
        src="/images/hero-bg.-newpng.png"
        alt="Dr. Syma Hamid"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center] lg:object-center"
      />
      <div className="absolute inset-0 bg-linear-to-r md:from-[#FBF8F3]/25 md:via-[#FBF8F3]/25 md:to-[#FBF8F3]/10 from-[#FBF8F3]/80 via-[#FBF8F3]/90 to-[#FBF8F3]/10 " />

      <img
        src="/images/QA3_7213-new.png"
        alt="Dr. Syma Hamid"
        width={3922}
        height={5883}
        priority
        quality={100}
        // sizes="(min-width: 1024px) 460px, 340px"
        className="object-contain max-md:hidden object-[80%_center] aspect-[3922/5883] absolute bottom-0 right-0 h-full "
      />
      {/* Keeps text readable on smaller screens where the photo sits behind it */}

      <div className="relative w-full">
        <Container className="py-12 lg:py-16 xl:py-20 max-md:pb-0 max-md:px-0">
          <div className="flex w-full max-w-[752px] md:ml-24 flex-col items-start gap-4 md:py-2 sm:gap-[22px] lg:max-w-[600px] xl:max-w-[752px]">
            <div className="max-md:px-3 w-full">
            {/* <Image src="/images/logo.png" alt="Dr. Syma Hamid" width={276} height={72} priority className=" w-[80%] h-auto md:h-[120px] md:w-auto  filter contrast-110 saturate-105 " /> */}
              <div className="w-full">
      <h1 className="font-[family-name:var(--font-cormorant)] text-[34px] sm:text-[44px] md:text-[52px] font-semibold tracking-[0.12em] leading-tight text-[#14291F] uppercase">
        Dr. Syma Hamid
      </h1>

      <p className="mt-1 font-[family-name:var(--font-montserrat)] font-bolder text-[13px] sm:text-[17px] md:text-[19px] font-medium tracking-[0.28em] leading-[1.8] text-[#A8875A] uppercase">
        Psychologist & Cognitive
        <br />
        Reframe Expert
      </p>
    </div>
            </div>
   <img
        src="/images/QA3_7213-new.png"
        alt="Dr. Syma Hamid"
        width={3922}
        height={5883}
        priority
        quality={100}
        // sizes="(min-width: 1024px) 460px, 340px"
        className="object-contain md:hidden object-bottom-right aspect-[3922/5883]  bottom-0 right-0 h-full "
      />

            {/* <h1 className=" font-cormorant text-3xl text-[#1c2e22] font-semibold leading-[1.05] capitalize sm:text-5xl lg:text-[80px] lg:leading-21">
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
            </Link> */}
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
