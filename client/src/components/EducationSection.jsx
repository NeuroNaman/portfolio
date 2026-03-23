// import { motion } from "framer-motion";
// import { GraduationCap, Calendar } from "lucide-react";

// const educationData = [
//   {
//     degree: "B.Tech in Computer Science (AI & ML)",
//     institute: "Lovely Professional University, Phagwara, Punjab",
//     duration: "Aug 2023 – Present",
//     score: "CGPA: 8.07",
//     highlights: [
//       "Specialized in Artificial Intelligence & Machine Learning",
//       "Built multiple real-world AI/ML projects",
//       "Strong focus on backend systems and model deployment"
//     ]
//   },
//   {
//     degree: "Senior Secondary (CBSE)",
//     institute: "SD Public School, Jagadhri, Haryana",
//     duration: "Apr 2021 – Mar 2022",
//     score: "",
//     highlights: [
//       "PCM Stream (Physics, Chemistry, Mathematics)",
//       "Developed strong analytical and problem-solving skills"
//     ]
//   },
//   {
//     degree: "Secondary (CBSE)",
//     institute: "SD Public School, Jagadhri, Haryana",
//     duration: "Completed",
//     score: "",
//     highlights: [
//       "Strong academic foundation",
//       "Early interest in technology and logical reasoning"
//     ]
//   }
// ];

// export const EducationSection = () => {
//   return (
//     <section
//       id="education"
//       className="relative py-20 px-6 bg-gradient-to-br from-background via-background to-primary/5"
//     >
//       <div className="container mx-auto max-w-6xl">

//         {/* HEADER */}
//         <div className="text-center mb-16">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//           >
//             <h2 className="text-4xl md:text-5xl font-bold mb-4">
//               Education
//             </h2>
//             <p className="text-muted-foreground max-w-2xl mx-auto">
//               My academic journey and foundation in computer science and artificial intelligence.
//             </p>
//           </motion.div>
//         </div>

//         {/* TIMELINE */}
//         <div className="relative">

//           {/* Vertical Line */}
//           <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-border transform md:-translate-x-1/2"></div>

//           <div className="space-y-12">

//             {educationData.map((edu, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 0.6 }}
//                 className={`relative flex flex-col md:flex-row items-start md:items-center ${
//                   index % 2 === 0 ? "md:flex-row-reverse" : ""
//                 }`}
//               >

//                 {/* Timeline Dot */}
//                 <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10"></div>

//                 {/* Card */}
//                 <div className="ml-12 md:ml-0 md:w-1/2 p-6 rounded-2xl border border-border bg-card/50 backdrop-blur-xl shadow-xl hover:shadow-2xl transition-all duration-300">

//                   {/* Degree */}
//                   <h3 className="text-xl font-bold flex items-center gap-2">
//                     <GraduationCap className="h-5 w-5 text-primary" />
//                     {edu.degree}
//                   </h3>

//                   {/* Institute */}
//                   <p className="text-primary font-medium mt-1">
//                     {edu.institute}
//                   </p>

//                   {/* Duration + Score */}
//                   <div className="flex justify-between items-center mt-3 text-sm text-muted-foreground">
//                     <span className="flex items-center gap-1">
//                       <Calendar className="h-4 w-4" />
//                       {edu.duration}
//                     </span>
//                     {edu.score && <span>{edu.score}</span>}
//                   </div>

//                   {/* Highlights */}
//                   <ul className="mt-4 space-y-2 text-muted-foreground">
//                     {edu.highlights.map((point, i) => (
//                       <li key={i} className="flex gap-2">
//                         <span className="w-2 h-2 bg-primary rounded-full mt-2" />
//                         {point}
//                       </li>
//                     ))}
//                   </ul>

//                 </div>

//               </motion.div>
//             ))}

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };


import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";

const educationData = [
  {
    degree: "B.Tech in Computer Science (AI & ML)",
    institute: "Lovely Professional University, Phagwara, Punjab",
    duration: "Aug 2023 – Present",
    score: "CGPA: 8.07",
    highlights: [
      "Specialized in Artificial Intelligence & Machine Learning",
      "Built multiple real-world AI/ML projects",
      "Strong focus on backend systems and model deployment"
    ]
  },
  {
    degree: "Senior Secondary (CBSE)",
    institute: "SD Public School, Jagadhri, Haryana",
    duration: "Apr 2021 – Mar 2022",
    score: "",
    highlights: [
      "PCM Stream (Physics, Chemistry, Mathematics)",
      "Developed strong analytical and problem-solving skills"
    ]
  },
  {
    degree: "Secondary (CBSE)",
    institute: "SD Public School, Jagadhri, Haryana",
    duration: "Completed",
    score: "",
    highlights: [
      "Strong academic foundation",
      "Early interest in technology and logical reasoning"
    ]
  }
];

export const EducationSection = () => {
  return (
    <section
      id="education"
      className="relative py-24 px-6 overflow-hidden"
    >
      {/* ✅ SAME BACKGROUND AS OTHER SECTIONS */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background to-background" />

      <div className="container mx-auto max-w-6xl">

        {/* 🔥 PREMIUM HEADER (MATCHES ACHIEVEMENTS) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center mb-16"
        >
          <GraduationCap className="text-primary w-8 h-8 mb-3" strokeWidth={2.5} />

          <h2 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            Education
          </h2>

          <p className="text-muted-foreground mt-3 text-center max-w-xl">
            My academic journey and strong foundation in AI, ML, and software engineering
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-border transform md:-translate-x-1/2"></div>

          <div className="space-y-12">

            {educationData.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >

                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10"></div>

                {/* CARD */}
                <div
                  className="
                    ml-12 md:ml-0 md:w-1/2 
                    p-6 rounded-2xl 
                    bg-background/60 backdrop-blur-xl
                    border border-white/10
                    shadow-lg hover:shadow-primary/20
                    transition-all duration-300
                  "
                >

                  {/* Degree */}
                  <h3 className="text-xl font-semibold flex items-center gap-2 text-foreground">
                    <GraduationCap className="h-5 w-5 text-primary" />
                    {edu.degree}
                  </h3>

                  {/* Institute */}
                  <p className="text-primary font-medium mt-1">
                    {edu.institute}
                  </p>

                  {/* Duration + Score */}
                  <div className="flex justify-between items-center mt-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {edu.duration}
                    </span>
                    {edu.score && <span>{edu.score}</span>}
                  </div>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    {edu.highlights.map((point, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2" />
                        {point}
                      </li>
                    ))}
                  </ul>

                </div>

              </motion.div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};