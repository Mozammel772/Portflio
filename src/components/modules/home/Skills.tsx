// src/components/modules/home/Skills.tsx
import { Code2, Database, Wrench } from "lucide-react";
import React from "react";

type SkillGroup = "Frontend" | "Backend" | "Tools";

const skills: Record<SkillGroup, string[]> = {
  Frontend: [
    "JavaScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "TypeScript",
    "shadcn/ui",
    "Redux",
    "Zustand",
    "TanStack Query",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "PostgreSQL",
    "Prisma",
    "JWT",
    "Stripe / Payment",
    "NextAuth.js",
  ],
  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Firebase",
    "Vercel",
    "Postman",
    "Figma",
    "Jira / Trello",
    "Cloud",
  ],
};

// এখানে JSX.Element এর পরিবর্তে React.ReactNode ব্যবহার করা হলো
const icons: Record<SkillGroup, React.ReactNode> = {
  Frontend: <Code2 className="w-6 h-6 text-cyan-400" />,
  Backend: <Database className="w-6 h-6 text-cyan-400" />,
  Tools: <Wrench className="w-6 h-6 text-cyan-400" />,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-gradient-to-b from-[#0f172a] to-[#020617] py-24"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-cyan-400">My Skills</h2>
          <p className="mt-2 text-sm tracking-widest text-gray-400 uppercase">
            Technologies I master as a full-stack developer
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {(Object.keys(skills) as SkillGroup[]).map((group) => (
            <div
              key={group}
              className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-md shadow-lg hover:shadow-cyan-500/10 transition"
            >
              {/* Card Header */}
              <div className="flex items-center gap-3 mb-6">
                {icons[group]}
                <h3 className="text-lg font-semibold text-white">{group}</h3>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-3 gap-3 text-xs">
                {skills[group].map((skill) => (
                  <div
                    key={skill}
                    className="rounded-lg bg-black/30 py-2 text-center text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
