// "use client";

// import {
//   Check,
//   Copy,
//   Facebook,
//   Github,
//   Linkedin,
//   Mail,
//   Phone,
//   Send,
// } from "lucide-react";
// import { useEffect, useState } from "react";

// export default function Contact() {
//   const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
//   const [mounted, setMounted] = useState(false);

//   // Set mounted to true only on client to avoid hydration mismatch
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const handleCopy = (text: string, index: number) => {
//     if (typeof window !== "undefined") {
//       navigator.clipboard.writeText(text);
//       setCopiedIndex(index);

//       setTimeout(() => {
//         setCopiedIndex(null);
//       }, 1500);
//     }
//   };

//   const contactItems = [
//     { icon: <Mail size={16} />, text: "mozammelhosen.dev@gmail.com" },
//     { icon: <Phone size={16} />, text: "+88017775775772" },
//     {
//       icon: <Facebook size={16} />,
//       text: "https://www.facebook.com/MozammelHosen772",
//     },
//     { icon: <Send size={16} />, text: "m.me/mozammelhosen772" },
//     { icon: <Linkedin size={16} />, text: "linkedin.com/in/mozammelhosen772" },
//     { icon: <Github size={16} />, text: "https://github.com/Mozammel772" },
//   ];

//   return (
//     <section
//       id="contact"
//       className="bg-gradient-to-b from-[#0f172a] to-[#020617] py-24"
//     >
//       <div className="max-w-6xl mx-auto px-4">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-cyan-400">STAY IN TOUCH</h2>
//           <p className="mt-2 text-sm tracking-widest text-gray-400 uppercase">
//             Hire your next MERN stack & Next.js developer
//           </p>
//         </div>

//         {/* Content */}
//         <div className="grid md:grid-cols-2 gap-12 items-start">
//           {/* Left Info */}
//           <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md shadow-lg">
//             <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
//               Mozammel Hosen
//             </h3>

//             <ul className="space-y-4 text-sm">
//               {contactItems.map((item, i) => (
//                 <li
//                   key={i}
//                   className="flex items-center justify-between gap-4
//                              rounded-lg px-3 py-2
//                              bg-black/20 border border-white/5
//                              text-gray-300"
//                 >
//                   {/* Left */}
//                   <div className="flex items-center gap-4">
//                     <span className="p-2 rounded-full bg-black/30 text-cyan-400">
//                       {item.icon}
//                     </span>
//                     <span className="select-text">{item.text}</span>
//                   </div>

//                   {/* Copy Button */}
//                   <button
//                     onClick={() => handleCopy(item.text, i)}
//                     className="p-2 rounded-md border border-white/10
//                                text-gray-400 hover:text-cyan-400
//                                hover:border-cyan-400 transition"
//                     title="Copy"
//                   >
//                     {mounted && copiedIndex === i ? (
//                       <Check size={16} className="text-green-400" />
//                     ) : (
//                       <Copy size={16} />
//                     )}
//                   </button>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Right Form */}
//           <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md shadow-lg">
//             <form className="space-y-6">
//               <div>
//                 <label className="text-xs uppercase tracking-wide text-gray-400">
//                   Full Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter your full name"
//                   className="mt-2 w-full rounded-lg bg-black/40
//                              border border-white/10 px-4 py-2.5
//                              text-sm text-white placeholder-gray-500
//                              focus:outline-none focus:border-cyan-400
//                              focus:ring-1 focus:ring-cyan-400 transition"
//                 />
//               </div>

//               <div>
//                 <label className="text-xs uppercase tracking-wide text-gray-400">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Enter your email address"
//                   className="mt-2 w-full rounded-lg bg-black/40
//                              border border-white/10 px-4 py-2.5
//                              text-sm text-white placeholder-gray-500
//                              focus:outline-none focus:border-cyan-400
//                              focus:ring-1 focus:ring-cyan-400 transition"
//                 />
//               </div>

//               <div>
//                 <label className="text-xs uppercase tracking-wide text-gray-400">
//                   Message
//                 </label>
//                 <textarea
//                   rows={4}
//                   placeholder="Write your message here"
//                   className="mt-2 w-full rounded-lg bg-black/40
//                              border border-white/10 px-4 py-2.5
//                              text-sm text-white placeholder-gray-500
//                              resize-none focus:outline-none
//                              focus:border-cyan-400
//                              focus:ring-1 focus:ring-cyan-400 transition"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="w-full rounded-lg bg-cyan-400 text-black
//                            py-2.5 text-sm font-semibold
//                            hover:bg-cyan-300 hover:-translate-y-0.5
//                            transition-all"
//               >
//                 SUBMIT
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";

import {
  Check,
  Copy,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { useState } from "react";

export default function Contact() {
  // Client-only detect, SSR safe
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [mounted] = useState(typeof window !== "undefined");

  const handleCopy = (text: string, index: number) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(text);
      setCopiedIndex(index);

      setTimeout(() => {
        setCopiedIndex(null);
      }, 1500);
    }
  };

  const contactItems = [
    { icon: <Mail size={16} />, text: "mozammelhosen.dev@gmail.com" },
    { icon: <Phone size={16} />, text: "+88017775775772" },
    {
      icon: <Facebook size={16} />,
      text: "https://www.facebook.com/MozammelHosen772",
    },
    { icon: <Send size={16} />, text: "m.me/mozammelhosen772" },
    { icon: <Linkedin size={16} />, text: "linkedin.com/in/mozammelhosen772" },
    { icon: <Github size={16} />, text: "https://github.com/Mozammel772" },
  ];

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-[#0f172a] to-[#020617] py-24"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-cyan-400">STAY IN TOUCH</h2>
          <p className="mt-2 text-sm tracking-widest text-gray-400 uppercase">
            Hire your next MERN stack & Next.js developer
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Info */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md shadow-lg">
            <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
              Mozammel Hosen
            </h3>

            <ul className="space-y-4 text-sm">
              {contactItems.map((item, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between gap-4
                             rounded-lg px-3 py-2
                             bg-black/20 border border-white/5
                             text-gray-300"
                >
                  {/* Left */}
                  <div className="flex items-center gap-4">
                    <span className="p-2 rounded-full bg-black/30 text-cyan-400">
                      {item.icon}
                    </span>
                    <span className="select-text">{item.text}</span>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(item.text, i)}
                    className="p-2 rounded-md border border-white/10
                               text-gray-400 hover:text-cyan-400
                               hover:border-cyan-400 transition"
                    title="Copy"
                  >
                    {mounted && copiedIndex === i ? (
                      <Check size={16} className="text-green-400" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Form */}
          <div className="rounded-2xl bg-white/5 border border-white/10 p-8 backdrop-blur-md shadow-lg">
            <form className="space-y-6">
              <div>
                <label className="text-xs uppercase tracking-wide text-gray-400">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="mt-2 w-full rounded-lg bg-black/40
                             border border-white/10 px-4 py-2.5
                             text-sm text-white placeholder-gray-500
                             focus:outline-none focus:border-cyan-400
                             focus:ring-1 focus:ring-cyan-400 transition"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wide text-gray-400">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="mt-2 w-full rounded-lg bg-black/40
                             border border-white/10 px-4 py-2.5
                             text-sm text-white placeholder-gray-500
                             focus:outline-none focus:border-cyan-400
                             focus:ring-1 focus:ring-cyan-400 transition"
                />
              </div>

              <div>
                <label className="text-xs uppercase tracking-wide text-gray-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your message here"
                  className="mt-2 w-full rounded-lg bg-black/40
                             border border-white/10 px-4 py-2.5
                             text-sm text-white placeholder-gray-500
                             resize-none focus:outline-none
                             focus:border-cyan-400
                             focus:ring-1 focus:ring-cyan-400 transition"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-cyan-400 text-black
                           py-2.5 text-sm font-semibold
                           hover:bg-cyan-300 hover:-translate-y-0.5
                           transition-all"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
