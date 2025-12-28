export default function Projects() {
  const projects = [
    {
      title: "Eductional Destination Platyfrom",
      tag: "Full Stack Project",
      description:
        "High-performance full-stack digital wallet built with React & TypeScript, featuring secure operations and a sleek UI.",
      image: "https://i.ibb.co/bg9QPDDK/Home-Eductc-12-27-2025-06-23-PM.png",
      tech: [
        "React.js",
        "TailwindCSS",
        "TypeScript",
        "Shadcn UI",
        "MongoDB",
        "Mongoose",
        "Express.js",
      ],
      github:
        "https://github.com/Mozammel772/Educational-Scholarship-Paid-Projects.git",
      live: "eductc.com",
    },
    {
      title: "Learn Quiz Platfrom",
      tag: "Full Stack Project",
      description:
        "A room rental platform featuring authentication and separate dashboards for users, members, and admins.",
      image: "https://i.ibb.co/Q30KDv8d/Nasmatics-Home-12-27-2025-06-18-PM.png",
      tech: ["React.js", "TailwindCSS", "Firebase", "MongoDB", "Express.js"],
      github:
        "https://github.com/Mozammel772/Learning-Quiz-Platfrom-Paid-Projects.git",
      live: "betheshape.com",
    },

    {
      title: "Nasmatic",
      tag: "Fullstack Website",
      description:
        "A scalable volunteer management platform built with React, TailwindCSS, Firebase, Express, and MongoDB.",
      image: "https://i.ibb.co/bMWwcrq6/Nasmatics-Home-12-27-2025-06-06-PM.png",
      tech: ["React", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Mozammel772/Mathematics-Paid-Projects",
      live: "https://nasmatics.com",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-gradient-to-b from-[#0f172a] to-[#020617] py-24"
    >
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-cyan-400">My Projects</h2>
          <p className="mt-2 text-sm tracking-widest text-gray-400 uppercase">
            MERN stack & Next.js portfolio showcase
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white/5 border border-white/10
                         overflow-hidden backdrop-blur-md shadow-lg
                         hover:shadow-cyan-500/10 transition
                         flex flex-col h-full"
            >
              {/* Image */}
              <div className="h-44 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                {/* Top content */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold text-cyan-400">
                      {project.title}
                    </h3>
                    <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300">
                      {project.tag}
                    </span>
                  </div>

                  <p className="text-sm text-gray-400 mb-4">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6 text-xs">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full bg-black/30 text-gray-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Buttons – always bottom */}
                <div className="flex gap-4 mt-auto">
                  <a
                    href={project.github}
                    className="flex-1 rounded-lg bg-cyan-400 text-black py-2 text-sm font-semibold text-center hover:bg-cyan-300 transition"
                  >
                    GitHub
                  </a>
                  <a
                    href={project.live}
                    className="flex-1 rounded-lg border border-cyan-400 text-cyan-400 py-2 text-sm font-semibold text-center hover:bg-cyan-400 hover:text-black transition"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
