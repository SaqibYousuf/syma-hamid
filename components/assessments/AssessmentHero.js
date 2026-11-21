
import Image from "next/image";
import Container from "@/components/constants/container";


export default function AssessmentHero() {
    return (
        <section className="relative isolate flex min-h-46.25 items-center justify-center overflow-hidden  bg-[#f5efe2] px-3 py-10 sm:min-h-51.25 md:min-h-55">
            {/* Background Image */}
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/images/assessment/hero.png"
                    alt="Hero Background"
                    className="h-full w-full object-cover object-center"
                    fill
                    priority
                    sizes="100vw"
                />
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 -z-10 bg-[#f5efe2]/40" />

            <Container>
                <div className="text-center max-w-2xl mx-auto">
                    {/* <p className="mb-2 font-avenir text-[12px] font-medium leading-[1.2] tracking-[2px] text-center uppercase text-[#263d35] sm:text-[16px] sm:tracking-[2.5px] md:text-[22px] md:leading-[76.97px] md:tracking-[3px]">
                        self reflection assestments
                    </p> */}

                    <h1 className="font-cormorant text-3xl text-[#1c2e22] font-semibold leading-[1.05] capitalize sm:text-5xl lg:text-[80px] lg:leading-21 xl:text-[94px] xl:leading-[84px]">
                        Tools For Deeper Insight
                    </h1>

                    <p className="mt-4 font-avenir text-[20px] font-medium leading-9 tracking-normal text-[#1c2e22]">
                        These gentle assessments are crafted to help you uncover meaningful insights, spot familiar patterns, and confidently take the next step in your healing
journey.
                    </p>
                </div>
            </Container>
        </section>
    );
}
