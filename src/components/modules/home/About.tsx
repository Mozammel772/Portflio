"use client";

import animationData from "@/animation/animation.json";
import Lottie from "lottie-react";
import { Atom, Code2, Database, Layers, Server } from "lucide-react";
import Link from "next/link";
export default function About() {
  return (
    <section id="about" className="relative bg-[#0b1120] px-4 py-24">
      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_50%_0%,#0f172a,transparent)]" />

      <div className="mx-auto max-w-7xl">
        {/* SECTION TITLE */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-cyan-400">About Me</h2>
          <p className="mt-3 text-sm uppercase tracking-widest text-gray-400">
            A Dedicated MERN & Next.js Developer
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid items-center gap-14 md:grid-cols-2">
          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <Lottie animationData={animationData} loop={true} autoplay={true} />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p className="mb-8 max-w-xl leading-relaxed text-gray-300">
              Hi there! I'm{" "}
              <span className="font-semibold text-cyan-400">
                Mozammel Hosen
              </span>
              , a Full Stack Developer specializing in building modern web
              applications using the <span className="text-cyan-400">MERN</span>
              , <span className="text-cyan-400">Next.js</span>, and{" "}
              <span className="text-cyan-400">PostgreSQL / Prisma</span> stacks.
              I focus on clean UI, performance, and scalable real-world
              solutions.
            </p>

            {/* SKILL CARDS */}
            <div className="grid gap-6 sm:grid-cols-3">
              {/* FRONTEND */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-cyan-400/40">
                <div className="mb-3 flex gap-2 text-cyan-400">
                  <Atom />
                  <Layers />
                </div>
                <h4 className="font-semibold text-white">Frontend</h4>
                <p className="mt-2 text-sm text-gray-400">
                  React, Next.js, Tailwind CSS
                </p>
              </div>

              {/* BACKEND */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-cyan-400/40">
                <div className="mb-3 flex gap-2 text-cyan-400">
                  <Server />
                  <Code2 />
                </div>
                <h4 className="font-semibold text-white">Backend</h4>
                <p className="mt-2 text-sm text-gray-400">Node.js, Express</p>
              </div>

              {/* FULL STACK */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:border-cyan-400/40">
                <div className="mb-3 text-cyan-400">
                  <Database />
                </div>
                <h4 className="font-semibold text-white">Full Stack</h4>
                <p className="mt-2 text-sm text-gray-400">
                  MongoDB, PostgreSQL
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <Link
                href="https://wa.me/8801775775772"
                className="border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
              >
                Let’s Talk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
