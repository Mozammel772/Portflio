"use client";

import { Button } from "@/components/ui/button";
import { Facebook, Github, Linkedin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0b1120] px-4 pt-24"
    >
      {/* BACKGROUND GRADIENT */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_20%_10%,#0f172a,transparent)]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">
        {/* LEFT CONTENT */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Hi, I'm <br />
            <span className="text-cyan-400">Mozammel Hosen</span>
          </h1>

          <h2 className="mt-3 text-2xl font-semibold text-cyan-400">
            Full Stack Developer
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 md:text-base text-justify">
            I am a motivated and adaptable individual with a passion for
            learning and delivering high-quality results. With a positive
            mindset, I love building modern & scalable web applications.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            {/* RESUME */}
            <a href="/Mozammel-Hosen.pdf" download="Mozammel-Hosen-Resume.pdf">
              <Button className="rounded-md bg-cyan-400 px-6 py-5 text-black hover:bg-cyan-500">
                Resume
              </Button>
            </a>

            {/* HIRE ME */}
            <a href="contact">
              <Button
                variant="outline"
                className="rounded-md border-cyan-400 px-6 py-5 text-cyan-400 hover:bg-cyan-400 hover:text-black"
              >
                Hire Me
              </Button>
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-6 flex justify-center gap-6 md:justify-start">
            {/* GITHUB */}
            <a
              href="https://github.com/Mozammel772"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <Github size={22} />
            </a>

            {/* LINKEDIN */}
            <a
              href="https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <Linkedin size={22} />
            </a>

            {/* FACEBOOK */}
            <a
              href="https://www.facebook.com/MozammelHosen772"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 transition hover:text-cyan-400"
            >
              <Facebook size={22} />
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE WITH RING */}
        <div className="flex justify-center">
          <div className="relative flex h-[360px] w-[360px] items-center justify-center">
            {/* OUTER RING */}
            <div className="absolute inset-0 rounded-full border-[3px] border-cyan-400/30" />

            {/* ANIMATED ARC */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border-t-[4px] border-cyan-400" />

            {/* IMAGE */}
            <img
              src="/img.png" // তোমার image path
              alt="Profile"
              className="relative z-10 h-72 w-72 rounded-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
