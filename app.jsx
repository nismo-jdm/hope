```jsx
"use client";

import { motion } from "framer-motion";
import { Menu, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function HeroSection() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
      },
    }),
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B0B0B] text-[#F5EFE6]">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-[-100px] h-[500px] w-[500px] rounded-full bg-[#C8A96B]/10 blur-[150px]" />
        <div className="absolute bottom-[-250px] right-[-150px] h-[600px] w-[600px] rounded-full bg-[#D6C2A8]/10 blur-[180px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black" />

        <div className="absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[radial-gradient(circle_at_center,rgba(200,169,107,0.08)_0,transparent_70%)]" />
        </div>
      </div>

      {/* Navbar */}
      <header className="fixed left-0 top-0 z-50 w-full px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#C8A96B]/20 bg-white/5 px-8 py-4 backdrop-blur-xl">

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold tracking-wider text-[#C8A96B]"
          >
            HOPE STUDY ABROAD
          </motion.div>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              "Home",
              "About",
              "Destinations",
              "Services",
              "Universities",
              "Testimonials",
              "Contact",
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm tracking-wide text-[#F5EFE6]/80 transition hover:text-[#C8A96B]"
              >
                {item}
              </a>
            ))}
          </nav>

          <button
            className="lg:hidden"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu className="text-[#C8A96B]" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-3xl border border-[#C8A96B]/20 bg-[#111111]/95 p-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-5">
              {[
                "Home",
                "About",
                "Destinations",
                "Services",
                "Universities",
                "Testimonials",
                "Contact",
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[#F5EFE6]/80 hover:text-[#C8A96B]"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </header>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28">
        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* Left Content */}
          <div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="mb-5 uppercase tracking-[0.4em] text-[#C8A96B]"
            >
              Premium Overseas Education Consultancy
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="mb-8 text-5xl font-black leading-tight md:text-7xl"
            >
              Turn Your Dreams Into
              <span className="block text-[#C8A96B]">
                Global Success
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="mb-10 max-w-xl text-lg leading-relaxed text-[#D6C2A8]"
            >
              Premium guidance for higher education in Russia and China.
              From university admissions and scholarships to visas and
              international career opportunities.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={4}
              className="flex flex-wrap gap-5"
            >
              <button className="group flex items-center gap-3 rounded-full bg-[#C8A96B] px-8 py-4 font-semibold text-black transition hover:scale-105">
                Start Your Journey
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <button className="rounded-full border border-[#C8A96B]/30 bg-white/5 px-8 py-4 backdrop-blur-xl transition hover:border-[#C8A96B] hover:bg-white/10">
                Book Free Consultation
              </button>
            </motion.div>

            {/* Statistics */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              className="mt-16 grid grid-cols-3 gap-6"
            >
              <div>
                <h3 className="text-3xl font-bold text-[#C8A96B]">500+</h3>
                <p className="text-sm text-[#D6C2A8]">
                  Students Placed
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#C8A96B]">98%</h3>
                <p className="text-sm text-[#D6C2A8]">
                  Visa Success
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-[#C8A96B]">120+</h3>
                <p className="text-sm text-[#D6C2A8]">
                  Universities
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#C8A96B]/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[40px] border border-[#C8A96B]/20 bg-white/5 shadow-[0_0_60px_rgba(200,169,107,0.1)] backdrop-blur-xl">

              <Image
                src="/images/hero.jpg"
                alt="Hope Study Abroad"
                width={900}
                height={1200}
                priority
                className="h-[700px] w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Floating Card */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-black/30 p-6 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm text-[#C8A96B]">
                      Study Destination
                    </p>
                    <h3 className="text-2xl font-bold">
                      Russia & China
                    </h3>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-[#C8A96B]">
                      Consultation
                    </p>
                    <h3 className="text-2xl font-bold">
                      Free
                    </h3>
                  </div>

                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Animated Gold Line */}
      <motion.div
        animate={{
          opacity: [0.3, 1, 0.3],
          scaleX: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
        className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#C8A96B] to-transparent"
      />
    </section>
  );
}
```
