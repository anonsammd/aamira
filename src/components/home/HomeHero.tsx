"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const GD_HOTEL_SLIDES = [
  {
    src: "/images/projects/grand-dreams-hero.jpg",
    alt: "The Grand Dreams GD Hotel Kapashera Delhi",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-01.jpg",
    alt: "GD Hotel construction site view 1",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-03.jpg",
    alt: "GD Hotel construction site view 2",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-05.jpg",
    alt: "GD Hotel construction site view 3",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-07.jpg",
    alt: "GD Hotel construction site view 4",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-10.jpg",
    alt: "GD Hotel construction site view 5",
  },
  {
    src: "/media/gd-hotel/gd-hotel-construction-15.jpg",
    alt: "GD Hotel construction site view 6",
  },
];

export function HomeHero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % GD_HOTEL_SLIDES.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      className="relative mt-[68px] h-[300px] w-full overflow-hidden bg-[#061124] sm:mt-[76px] sm:h-[460px] md:mt-[84px] md:h-[600px] lg:mt-[106px] lg:h-[78vh]"
      aria-roledescription="carousel"
      aria-label="GD Hotel Image Slider"
    >
      {GD_HOTEL_SLIDES.map((slide, idx) => (
        <div
          key={slide.src}
          className={cn(
            "absolute inset-0 transition-opacity duration-700 ease-out",
            idx === index ? "opacity-100" : "pointer-events-none opacity-0"
          )}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}
    </section>
  );
}
