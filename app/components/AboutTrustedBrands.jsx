"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Marquee from "./Marquee";

export default function AboutTrustedBrands({ clients }) {
  const logos = clients.map(([name, src]) => ({ name, src }));

  return (
    <section className="overflow-hidden bg-[#F8FAFC] px-4 py-16 sm:px-6 md:px-[4vw] md:py-[6vw]">
      <div className="mx-auto max-w-7xl md:max-w-[88vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-3xl md:mb-[3vw] md:max-w-[60vw]"
        >
          <p className="mb-3 inline-flex rounded-full bg-[#FF5914]/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#FF5914] md:mb-[0.8vw] md:px-[1vw] md:py-[0.45vw] md:text-[0.85vw]">
            Trusted by brands ready to scale
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0B1B3D] sm:text-4xl md:text-[3vw]">
            Good work grows through good partnerships.
          </h2>
        </motion.div>
        <div className="relative flex w-full items-center overflow-hidden py-4 md:py-[1vw]">
          <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-16 bg-gradient-to-r from-[#F8FAFC] to-transparent sm:w-24 md:w-[8vw]" />
          <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-16 bg-gradient-to-l from-[#F8FAFC] to-transparent sm:w-24 md:w-[8vw]" />
          <Marquee
            items={logos}
            label="client logos"
            duration="11s"
            listClassName="gap-3 pr-3 sm:gap-4 sm:pr-4 md:gap-[1vw] md:pr-[1vw]"
            controlClassName="bg-[#180336]/10 text-[#180336] hover:bg-[#180336]/20"
            renderItem={(logo, isClone) => (
              <motion.div
                whileHover={{ scale: 1.04 }}
                className="flex h-20 w-40 items-center justify-center rounded-xl border border-[#E8EAF0] bg-white p-4 sm:w-44 md:h-[5.5vw] md:w-[11vw] md:rounded-[0.8vw] md:p-[1vw]"
              >
                <Image
                  src={logo.src}
                  alt={isClone ? "" : `${logo.name} logo`}
                  width={180}
                  height={72}
                  unoptimized
                  loading="lazy"
                  decoding="async"
                  className="h-auto max-h-12 w-auto max-w-full object-contain"
                />
              </motion.div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
