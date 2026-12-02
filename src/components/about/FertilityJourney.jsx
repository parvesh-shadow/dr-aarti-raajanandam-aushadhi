import Image from "next/image";

import image1 from "@/assets/about/journey-1.jpg";
import image2 from "@/assets/about/journey-2.jpg";
import image3 from "@/assets/about/journey-3.jpg";
import image4 from "@/assets/about/journey-4.jpg";
import image5 from "@/assets/about/journey-5.jpg";
import image6 from "@/assets/about/journey-6.jpg";
import image7 from "@/assets/about/journey-7.jpg";
import image8 from "@/assets/about/journey-8.jpg";
import image9 from "@/assets/about/journey-9.jpg";
import image10 from "@/assets/about/journey-10.jpg";
import image11 from "@/assets/about/journey-11.jpg";

// Size of the desktop artboard. All `box` and `path` values use these units.
const FRAME = { width: 789, height: 462 };

// box: [x, y, width, height] of the tile. path: its visible (curved) shape.
const images = [
  { src: image1, alt: "Doctor holding a newborn baby", box: [0, 0, 159, 145],
    path: "M0 0 H159 L134 145 Q68 143 0 132 Z" },
  { src: image2, alt: "Doctor with a newborn baby", box: [138, 0, 202, 149],
    path: "M163 0 H340 Q318 5 313 23 L287 147 Q214 149 138 145 Z" },
  { src: image3, alt: "Doctor caring for a newborn baby", box: [266, 3, 252, 280],
    path: "M269 255 L316 27 Q321 5 348 4 Q389 2 432 5 Q457 6 462 28 L514 251 Q520 277 494 279 Q391 285 288 279 Q264 277 269 255 Z" },
  { src: image4, alt: "Doctor holding a newborn", box: [442, 0, 203, 149],
    path: "M442 0 H642 L645 144 Q570 149 493 147 L467 23 Q463 5 442 0 Z" },
  { src: image5, alt: "Doctor with a newborn baby", box: [646, 0, 143, 145],
    path: "M646 0 H789 V130 Q720 142 649 145 Z" },
  { src: image6, alt: "Doctor with mother and baby", box: [0, 136, 136, 142],
    path: "M0 136 Q68 147 136 149 L131 278 Q65 277 0 274 Z" },
  { src: image7, alt: "Doctor holding a newborn", box: [136, 149, 151, 130],
    path: "M141 149 Q214 153 287 151 L262 279 L136 278 Z" },
  { src: image8, alt: "Mother and newborn baby", box: [497, 148, 154, 131],
    path: "M497 151 Q570 152 642 148 L651 278 L522 279 Z" },
  { src: image9, alt: "Doctor caring for a newborn", box: [646, 134, 143, 144],
    path: "M646 148 Q720 145 789 134 V278 H655 Z" },
  { src: image10, alt: "Doctor with newborn baby", box: [0, 278, 132, 120],
    path: "M0 278 Q65 281 132 282 V392 Q65 394 0 398 Z" },
  { src: image11, alt: "Doctor holding a newborn baby", box: [658, 278, 131, 120],
    path: "M658 279 L789 278 V398 Q723 394 658 392 Z" },
];

const percent = (value, total) => `${(value / total) * 100}%`;

export default function FertilityJourney() {
  return (
    <section
      aria-labelledby="journey-heading"
      className="w-full overflow-hidden bg-white py-5 sm:py-8 lg:py-10"
    >
      {/* Curved clip shapes (used on desktop only) */}
      <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
        <defs>
          {images.map(({ box: [x, y, width, height], path }, index) => (
            <clipPath
              key={index}
              id={`journey-clip-${index}`}
              clipPathUnits="objectBoundingBox"
            >
              {/* Converts artboard units into 0–1 units of the tile */}
              <path
                d={path}
                transform={`scale(${1 / width} ${1 / height}) translate(${-x} ${-y})`}
              />
            </clipPath>
          ))}
        </defs>
      </svg>

      <div className="mx-auto w-full max-w-[1440px] lg:relative lg:h-[clamp(420px,48vw,620px)] lg:[container-type:inline-size]">
        {/* Photos: grid on mobile/tablet, curved collage on desktop */}
        <div className="grid grid-cols-2 gap-2 px-4 sm:grid-cols-3 sm:px-6 lg:contents">
          {images.map(({ src, alt, box: [x, y, width, height] }, index) => (
            <div
              key={index}
              style={{
                "--x": percent(x, FRAME.width),
                "--y": percent(y, FRAME.height),
                "--w": percent(width, FRAME.width),
                "--h": percent(height, FRAME.height),
                "--clip": `url(#journey-clip-${index})`,
              }}
              className={`relative overflow-hidden lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:h-[var(--h)] lg:w-[var(--w)] lg:[clip-path:var(--clip)] ${
                index === 2
                  ? "col-span-2 aspect-[4/3] sm:col-span-1 sm:row-span-2 sm:aspect-auto lg:aspect-auto"
                  : "aspect-[4/3] lg:aspect-auto"
              }`}
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority={index < 5}
                sizes={`(min-width: 1440px) ${Math.ceil((width / FRAME.width) * 1440)}px, (min-width: 1024px) ${Math.ceil((width / FRAME.width) * 100)}vw, (min-width: 640px) 33vw, ${index === 2 ? "100vw" : "50vw"}`}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Content card: below photos on mobile, overlapping on desktop */}
        <div className="bg-white px-6 py-7 border-4 border-[#C5A84C] rounded-t-4xl text-center sm:px-14 lg:absolute lg:bottom-0 lg:left-[16.6%] lg:z-10 lg:flex lg:h-[45%] lg:w-[66.8%] lg:flex-col lg:items-center lg:justify-center lg:px-[2cqw] lg:py-0">
          <h2
            id="journey-heading"
            className="text-xl font-semibold pt-6 leading-snug text-gray-900 sm:text-2xl lg:text-[clamp(17px,1.7cqw,24px)] xl:text-3xl lg:leading-[1.3]"
          >
            Every Fertility Journey Deserves
            <br />
            Understanding and Care
          </h2>

          <div className="mx-auto mt-4 max-w-2xl  text-sm pb-6 leading-relaxed text-gray-800 max-lg:space-y-3 lg:mt-[1.2cqw] lg:max-w-[56cqw] lg:text-[clamp(11.5px,1.12cqw,16px)] lg:leading-[1.32]">
            <p>
              Fertility is a deeply personal journey. We believe women deserve
              compassionate support, accessible information and a thoughtful
              approach to reproductive wellbeing.
            </p>

            <p>
              Our focus includes menstrual health, ovulation awareness,
              preconception wellness, nutrition and lifestyle factors that may
              influence fertility. We also share educational perspectives on
              traditional Ayurvedic wellness practices to help women explore
              their options with greater understanding.
            </p>

            <p>
              Every woman’s experience is different. Our aim is to create a
              supportive environment where women can learn, ask questions and
              make informed choices without pressure or unrealistic promises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

