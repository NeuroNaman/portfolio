// import { Trophy } from "lucide-react";
// import { motion } from "framer-motion";

// const achievements = [
//   {
//     title: "Achievement Title",
//     description: "Short description of your achievement",
//     year: "2025"
//   }
// ];

// export const AchievementsSection = () => {
//   return (
//     <section id="achievements" className="py-20 px-6">
//       <div className="container mx-auto max-w-6xl">

//         <h2 className="text-4xl font-bold text-center mb-12">
//           Achievements
//         </h2>

//         <div className="grid md:grid-cols-2 gap-6">

//           {achievements.map((item, index) => (
//             <motion.div
//               key={index}
//               className="p-6 rounded-2xl border border-border bg-card/50 shadow-lg"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//             >
//               <div className="flex items-center gap-3 mb-3">
//                 <Trophy className="text-primary" />
//                 <h3 className="font-bold text-lg">{item.title}</h3>
//               </div>

//               <p className="text-muted-foreground">
//                 {item.description}
//               </p>

//               <span className="text-sm text-primary mt-2 block">
//                 {item.year}
//               </span>
//             </motion.div>
//           ))}

//         </div>

//       </div>
//     </section>
//   );
// };

import { Award, Terminal, Users, Shield, Eye } from "lucide-react";
import { motion } from "framer-motion";

const achievements = [
  {
    title: "Algorithmic Mastery",
    description: "Solved over 800 DSA problems including 500+ advanced LeetCode challenges.",
    icon: Terminal,
  },
  {
    title: "LeetCode Contributions",
    description: "Reached 2,000+ views by sharing optimized algorithmic solutions and technical insights with the developer community.",
    icon: Eye,
  },
  {
    title: "Rajya Puraskar Nominee",
    description: "Nominated for Governor's Award in Scouts & Guides for discipline and leadership.",
    icon: Shield,
  },
  {
    title: "Department Leadership",
    description: "Selected twice as Class Representative by HOD for leadership and communication.",
    icon: Users,
  }
];

export const AchievementsSection = () => {
  return (
    <section
      id="achievements"
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* ✅ FIX: SAME BACKGROUND AS WEBSITE */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-background" />

      <div className="container mx-auto max-w-6xl">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center mb-16"
        >
          <Award className="text-primary w-8 h-8 mb-3" strokeWidth={2.5} />
          
          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Achievements
          </h2>

          <p className="text-muted-foreground mt-3 text-center max-w-xl">
            Key milestones, leadership roles, and technical accomplishments
          </p>
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="
                  group relative p-[1px] rounded-2xl 
                  bg-gradient-to-b from-white/10 to-transparent 
                  hover:from-primary/40 transition-all duration-500
                "
              >
                {/* CARD */}
                <div
                  className="
                    h-full w-full 
                    bg-background/60 backdrop-blur-xl 
                    border border-white/10
                    rounded-2xl p-8 
                    flex flex-col gap-4
                    transition-all duration-300 
                    group-hover:-translate-y-1
                    group-hover:shadow-lg group-hover:shadow-primary/20
                  "
                >
                  
                  {/* ICON */}
                  <div
                    className="
                      p-3 rounded-xl 
                      bg-primary/10 text-primary
                      group-hover:scale-110 transition-transform duration-300
                    "
                  >
                    <Icon size={26} strokeWidth={2} />
                  </div>

                  {/* TEXT */}
                  <div>
                    <h3 className="font-semibold text-xl text-foreground mb-2">
                      {item.title}
                    </h3>

                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
};