import Image from "next/image";
import Container from "../constants/container";
import { ArrowRight } from "lucide-react";

function WheelEmotionHeader({ wheel = null }) {
  const available = Boolean(wheel?.emotions?.length);

  return (
    <section className="relative flex min-h-155 w-full items-center sm:min-h-140 lg:min-h-130 xl:min-h-[34.17vw]">
      <Image
        src="/images/wheel_of_emotion/hero-bg.png"
        alt="Dr. Syma Hamid"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-x-[-1]"
      />
      {/* Keeps text readable on smaller screens where the photo sits behind it */}
      <div className="absolute inset-0 bg-linear-to-r from-[#FBF8F3]/95 via-[#FBF8F3]/80 to-[#FBF8F3]/10 opacity-50" />

      <div className="relative w-full">
        <Container className="py-12 lg:py-16 xl:py-20">
          <div className="flex w-full max-w-188 flex-col items-start gap-4 py-2 sm:gap-5.5 lg:max-w-150 xl:max-w-188">
            <h1 className="font-cormorant text-3xl text-[#1c2e22] font-semibold leading-[1.05] capitalize sm:text-5xl lg:text-[80px] lg:leading-21">
              wheel of emotions
            </h1>
            {/* <p className="font-avenir text-[20px] font-medium leading-9 tracking-normal text-[#1c2e22]">
               
            </p> */}
            
<p className="font-avenir text-[#1c2e22] text-[20px] font-normal">
          Discover what your emotions are telling you. Through compassionate support and practical psychological tools, gain the
clarity needed to break old patterns and live with greater purpose.
          </p>
           
          </div>
        </Container>
      </div>
    </section>
  );
}

export default WheelEmotionHeader;
