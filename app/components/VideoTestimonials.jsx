"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function VideoTestimonials() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Vidhi Mehta",
      role: "KOA",
      logo: "/assets/clients/koa-logo.webp",
      quote:
        "Working with Rivreach on the monthly social media grids and Meta Ads for Airvear and KOA has been a great experience. Their designs are creative, visually appealing and consistently well-executed, with a good understanding of each brand's requirements. The Meta Ads campaigns also delivered encouraging results, with good reach, engagement and conversions. What really stands out is their quick turnaround time, prompt service and availability whenever needed. They're reliable, responsive and easy to work with. Would definitely recommend them for their creative skills, professional approach and commitment to delivering results.",
    },
    {
      name: "Sumit",
      role: "Radcliffe",
      logo: "/assets/clients/radcliffe-education-logo.webp",
      quote:
        "I had the opportunity to work with Rivreach during our agency onboarding and account management process. They handled the account and consistently demonstrated strong expertise in performance marketing. They have a good understanding of campaign strategy, execution, and optimisation, along with a professional and result-oriented approach. It was a great experience working with them. I truly appreciate their skills, dedication, and commitment. I would definitely recommend them to anyone looking for a knowledgeable and capable performance marketing agency.",
    },
    {
      name: "Shweta",
      role: "Makoons",
      logo: "/assets/clients/makons-logo.webp",
      quote:
        "Working with Rivreach for our preschool franchise campaigns has been a very smooth experience. Earlier we used to get a lot of irrelevant inquiries, which wasted our sales team's time, so getting genuinely qualified franchise leads with the right investment capacity was our main priority. The team understood this from day one and structured the campaigns accordingly. Over the last few months, our lead quality and connect rates have improved noticeably. They are proactive with optimizations, transparent in reporting, and quick to jump on a call whenever we need changes. Definitely a solid team to work with for franchise growth.",
    },
    {
      name: "Siddhi",
      role: "Gogglescraft",
      logo: "/assets/clients/gc-logo.webp",
      quote:
        "We brought Rivreach on board to handle our performance marketing and scale our online eyewear orders. What I appreciate most about them is that they don't just look at surface-level ad metrics, they actually pay attention to our margins, product-level performance, and overall ROAS. They tested different angles and creatives consistently until we found what actually converts for our frames and sunglasses. Communication is straightforward, no unnecessary jargon, and they take ownership when numbers fluctuate. Happy with the consistency we've built together so far.",
    },
    {
      name: "Hitesh",
      role: "Beshak",
      logo: "/assets/clients/beshak-logo.webp",
      quote:
        "Insurance is a tough category for paid ads because trust and intent matter a lot more than just cheap leads. Rivreach did a good job understanding our advisory model and focusing on people who are genuinely looking for guidance on term and health insurance rather than just chasing volume. Their structured approach to testing audiences, ad messaging, and landing page tweaks helped us bring in better-quality consultation bookings. They're responsive, data-driven, and easy to coordinate with on a day-to-day basis. Would gladly recommend them to any brand looking for a reliable performance marketing partner.",
    },
  ];

  return (
    <section id="testimonials" className="relative overflow-hidden border-b border-[#E7E1FF] bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1EAFE] py-20 md:py-[6vw]">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#480ED8]/[0.07] blur-[90px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#FF5914]/[0.08] blur-[90px]" />

      <div className="relative mx-auto w-full max-w-full px-4 md:max-w-[82vw] md:px-[2vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-[2.5vw]"
        >
          <p className="mb-4 inline-flex rounded-full border border-[#480ED8]/10 bg-[#480ED8]/[0.07] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#480ED8] md:mb-[1vw] md:px-[1vw] md:py-[0.45vw] md:text-[0.78vw]">
            Client Testimonials
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#0B1B3D] sm:text-4xl md:text-[3.2vw] md:leading-[1.1]">
            Proven Results. <span className="text-[#FF5914]">Lasting Partnerships.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base md:mt-[1.2vw] md:text-[1.05vw] md:leading-[1.6vw]">
            Hear from the brands partnering with Rivreach to improve lead quality,
            creative performance and sustainable growth.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="mb-6 flex items-center justify-between gap-4 md:mb-[1.5vw] md:gap-[1vw]">
            <div className="flex items-center gap-2 md:gap-[0.5vw]">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => swiperRef.current?.slideToLoop(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? "w-8 bg-[#480ED8]" : "w-2.5 bg-[#CFC1F5] hover:bg-[#480ED8]/60"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2 md:gap-[0.6vw]">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="rounded-full border border-[#D9CDF6] bg-white p-3 text-[#480ED8] shadow-md transition-all hover:-translate-x-0.5 hover:border-[#480ED8] hover:bg-[#480ED8] hover:text-white md:p-[0.7vw]"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="h-5 w-5 md:h-[1.2vw] md:w-[1.2vw]" />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="rounded-full border border-[#D9CDF6] bg-white p-3 text-[#480ED8] shadow-md transition-all hover:translate-x-0.5 hover:border-[#480ED8] hover:bg-[#480ED8] hover:text-white md:p-[0.7vw]"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="h-5 w-5 md:h-[1.2vw] md:w-[1.2vw]" />
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-6xl">
            <Swiper
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              modules={[Autoplay]}
              loop
              speed={600}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              grabCursor
              slidesPerView={1}
              slidesPerGroup={1}
              spaceBetween={20}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
              }}
            >
              {testimonials.map((item) => (
                <SwiperSlide key={item.name} className="!h-auto">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-[#E7E1FF] bg-white shadow-[0_12px_40px_rgba(72,14,216,0.08)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[#CDBDF5] hover:shadow-[0_18px_50px_rgba(72,14,216,0.14)] md:min-h-[480px] md:rounded-[1.2vw]"
                  >
                    <div className="h-1.5 w-full shrink-0 bg-gradient-to-r from-[#480ED8] via-[#7C4DDB] to-[#FF5914]" />
                    <div className="flex flex-1 flex-col p-6 md:p-[1.5vw]">
                      <div className="mb-5 flex items-center justify-between md:mb-[1.2vw]">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#480ED8]/10 bg-[#480ED8]/[0.07] text-sm font-bold text-[#480ED8] md:h-[3vw] md:w-[3vw] md:text-[0.95vw]">
                          {item.name.charAt(0)}
                        </div>
                        <Quote className="h-8 w-8 shrink-0 fill-[#FF5914]/10 text-[#FF5914] md:h-[2.1vw] md:w-[2.1vw]" />
                      </div>
                      <p className="flex-1 text-sm leading-7 text-[#475569] md:text-[0.82vw] md:leading-[1.3vw]">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mx-6 mb-6 flex items-center justify-between gap-3 border-t border-[#EEE9F8] pt-5 md:mx-[1.5vw] md:mb-[1.5vw] md:pt-[1vw]">
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#480ED8] md:text-[1.05vw] md:leading-[1.3vw]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#FF5914] md:mt-[0.25vw] md:text-[0.72vw]">
                          {item.role}
                        </p>
                      </div>
                      <div className="flex h-10 w-24 shrink-0 items-center justify-center rounded-xl border border-[#EEE9F8] bg-white px-2 py-1 md:h-[2.8vw] md:w-[7vw] md:rounded-[0.7vw] md:px-[0.5vw]">
                        <Image
                          src={item.logo}
                          alt={`${item.role} logo`}
                          width={144}
                          height={48}
                          unoptimized
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

      </div>

    </section>
  );
}
