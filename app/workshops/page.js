import { connection } from "next/server";
import { WorkshopCard } from "@/components/workshops/workshop-card";
import { listUpcomingWorkshops } from "@/lib/workshops";
import Image from "next/image";

export const metadata = {
  title: "Workshops",
  description: "Interactive, reflective workshops for inner growth.",
};

export default async function WorkshopsPage() {
  await connection(); // always read fresh data (seats change with every booking)

  let workshops = [];
  let loadError = false;
  try {
    workshops = await listUpcomingWorkshops();
  } catch (error) {
    console.error("[workshops] failed to load", error);
    loadError = true;
  }

  return (
    <main className="relative min-h-screen bg-[#F7F4EE] font-avenir text-[#5A5649]">
      <div className="absolute inset-0 z-2">
          <Image
            src="/images/services/celestial_bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right "
          />
        </div>
      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="font-cormorant [text-shadow:1px_1px_white] text-3xl text-[#1c2e22] font-semibold leading-[1.05] capitalize sm:text-5xl lg:text-[80px] lg:leading-21">Innerflow workshop series</h1>
          <p className="mt-4 font-avenir [text-shadow:1px_1px_white] text-[20px] font-medium leading-9 tracking-normal text-[#1c2e22]">
            Each workshop is designed as an interactive,
deep reflective conversation with Dr. Syma Hamid
          </p>
          <div className="mx-auto mt-5 h-px w-16 bg-[#223329]/30" />
          <p className="mt-5 text-base leading-relaxed font-bold text-[#6B675C]">
            Limited seat workshop gatherings
          </p>
        </header>

        {loadError ? (
          <p className="mx-auto mt-14 max-w-md text-center text-base">
            Workshops could not be loaded right now. Please refresh the page or try again in a few minutes.
          </p>
        ) : workshops.length === 0 ? (
          <p className="mx-auto mt-14 max-w-md text-center text-base">
            New workshops will be announced soon. Please check back later.
          </p>
        ) : (
          /* 1 column on mobile, 2 on tablet, 3 on desktop. All cards share the same size. */
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {workshops.map((w) => (
              <WorkshopCard key={w.slug} workshop={w} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
