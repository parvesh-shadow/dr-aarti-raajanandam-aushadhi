
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import founderImage from "@/assets/founder.jpg";

export default function FounderSection() {
  return (
    <section
      aria-labelledby="founder-heading"
      className="bg-[#FAFAFA]"
    >
      <div className="mx-auto grid items-center gap-8 py-10 sm:py-14 md:grid-cols-2 md:gap-12 px-4 sm:px-6 lg:px-8 lg:px-20">

        {/* Image */}
        <div className="mx-auto w-full max-w-xs sm:max-w-sm md:w-[413px] md:max-w-none">
          <Image
            src={founderImage}
            alt="Dr. Arti, Founder of Raaj Anandam Aushadhi"
            sizes="(min-width: 768px) 413px, 90vw"
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Content */}
        <div>
          {/* Founder designation */}
          <p className="text-base font-bold tracking-wide text-[#343434] sm:text-lg">
            Founder - Raaj Anandam Aushadhi
          </p>

          {/* Main heading */}
          <h2
            id="founder-heading"
            className="mt-3 max-w-lg text-2xl font-semibold leading-snug text-[#292929] sm:text-3xl lg:text-3xl xl:text-4xl"
          >
            Ayurveda is not a quick fix. It is a way back to yourself.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-700 sm:text-base">
            Dr. Arti&rsquo;s Raaj Anandam Aushadhi is built around a simple
            philosophy: Ayurveda should be approachable, understandable and
            connected to everyday wellbeing.
          </p>

          {/* Doctor name */}
          <p className="mt-6 text-2xl font-bold text-[#C47732] sm:text-3xl">
            Dr. Arti
          </p>

          <p className="mt-1 text-sm font-medium text-gray-600 sm:text-base">
            (MS - Obstetrician &amp; Gynaecologist)
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">

            {/* Consultation Button */}
            <Link
              href="/appointment"
              className="group inline-flex items-center justify-center gap-3 bg-[#C47732] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#A85F24] hover:shadow-lg sm:text-base"
            >
              Book an Online Consultation

              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            {/* Know More Button */}
            <Link
              href="/founder"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#343434] transition-colors duration-300 hover:text-[#C47732] sm:text-base"
            >
              <span className="border-b-2 border-transparent pb-1 transition-colors group-hover:border-[#C47732]">
                Know More About Dr. Arti
              </span>

              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#C47732]"
                aria-hidden="true"
              />
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}


