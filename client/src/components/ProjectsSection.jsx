// // import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
// // import { useState, useRef } from "react";
// // import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// // const projects = [
// // {
// // id: 1,
// // title: "MedCortex",
// // category: "Healthcare AI",
// // description:
// // "AI diagnostic intelligence system combining disease prediction models, skin disease classification using ResNet18, and a RAG-powered medical assistant.",

// // // image: "/projects/project1.png",
// // video: "",

// // tags: [
// // "Python",
// // "PyTorch",
// // "FastAPI",
// // "LangChain",
// // "LightGBM",
// // "Optuna"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-red-500 to-rose-600",

// // status: "Live",

// // highlights: [
// // "Disease prediction using 4.9K medical records",
// // "Skin disease classifier with ResNet18",
// // "Optuna tuned ensemble model",
// // "RAG medical assistant"
// // ]
// // },

// // {
// // id: 2,
// // title: "PropPulse",
// // category: "Data Science",

// // description:
// // "Real estate analytics and recommendation engine predicting housing prices and recommending properties using machine learning.",

// // image: "/projects/project2.png",
// // video: "",

// // tags: [
// // "Python",
// // "Scikit-learn",
// // "Random Forest",
// // "Pandas",
// // "Plotly"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-indigo-500 to-purple-600",

// // status: "Live",

// // highlights: [
// // "Random Forest price prediction (R² = 0.90)",
// // "Advanced feature engineering pipeline",
// // "Interactive real estate analytics dashboard",
// // "Property recommendation system"
// // ]
// // },

// // {
// // id: 3,
// // title: "DocMind",
// // category: "Generative AI",

// // description:
// // "Multi-agent RAG document intelligence system enabling semantic search and natural language queries across documents.",

// // image: "/projects/project3.png",
// // video: "",

// // tags: [
// // "Python",
// // "FastAPI",
// // "LangGraph",
// // "ChromaDB",
// // "Embeddings",
// // "RAG"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-amber-500 to-orange-600",

// // status: "Live",

// // highlights: [
// // "Multi-agent architecture using LangGraph",
// // "Semantic document search",
// // "Vector database retrieval pipeline",
// // "Real-time document question answering"
// // ]
// // },

// // {
// // id: 4,
// // title: "DataSage",
// // category: "Agentic AI",

// // description:
// // "Conversational AI data analyst agent that writes Python code, executes analysis, and generates charts, tables and insights.",

// // image: "/projects/project4.png",
// // video: "",

// // tags: [
// // "Python",
// // "LangChain",
// // "Streamlit",
// // "Pandas",
// // "Plotly",
// // "E2B Sandbox"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-cyan-500 to-blue-600",

// // status: "Live",

// // highlights: [
// // "ReAct reasoning loop",
// // "Automatic Python code generation",
// // "Self correcting execution pipeline",
// // "Secure sandbox execution"
// // ]
// // },

// // {
// // id: 5,
// // title: "LexMind",
// // category: "Legal AI",

// // description:
// // "AI legal intelligence system using RAG architecture and DeepSeek reasoning models for legal document understanding.",

// // image: "/projects/project5.png",
// // video: "",

// // tags: [
// // "Python",
// // "DeepSeek",
// // "LangChain",
// // "FAISS",
// // "Ollama"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-violet-500 to-purple-600",

// // status: "Live",

// // highlights: [
// // "Legal document semantic search",
// // "DeepSeek reasoning model",
// // "Automated legal report generation",
// // "RAG based legal Q&A system"
// // ]
// // },

// // {
// // id: 6,
// // title: "Voxa",
// // category: "Voice AI",

// // description:
// // "AI voice assistant capable of answering questions, playing music from YouTube, fetching weather updates and managing reminders.",

// // image: "/projects/project6.png",
// // video: "",

// // tags: [
// // "Python",
// // "Flask",
// // "Speech Recognition",
// // "Groq API",
// // "Open-Meteo API"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: false,
// // accentColor: "from-sky-500 to-blue-600",

// // status: "Live",

// // highlights: [
// // "Voice command interaction",
// // "YouTube music playback",
// // "Live weather integration",
// // "Reminder notification system"
// // ]
// // },

// // {
// // id: 7,
// // title: "CareerForge",
// // category: "AI Platform",

// // description:
// // "AI powered job discovery platform scraping junior level jobs and scoring resume compatibility using AI.",

// // image: "/projects/project7.png",
// // video: "",

// // tags: [
// // "FastAPI",
// // "Next.js",
// // "TypeScript",
// // "Tailwind",
// // "SQLAlchemy",
// // "Groq"
// // ],

// // demoUrl: "#",
// // githubUrl: "#",

// // featured: true,
// // accentColor: "from-emerald-500 to-teal-600",

// // status: "Live",

// // highlights: [
// // "Automated job scraping engine",
// // "AI resume match scoring",
// // "Junior role filtering system",
// // "Background job scheduler"
// // ]
// // }

// // ];

// // const categoryColors = {
// // "Healthcare AI": "from-red-500/20 to-rose-600/20 text-red-500 border-red-500/30",
// // "Data Science": "from-indigo-500/20 to-purple-600/20 text-indigo-500 border-indigo-500/30",
// // "Generative AI": "from-amber-500/20 to-orange-600/20 text-amber-500 border-amber-500/30",
// // "Agentic AI": "from-cyan-500/20 to-blue-600/20 text-cyan-500 border-cyan-500/30",
// // "Legal AI": "from-violet-500/20 to-purple-600/20 text-violet-500 border-violet-500/30",
// // "Voice AI": "from-sky-500/20 to-blue-600/20 text-sky-500 border-sky-500/30",
// // "AI Platform": "from-emerald-500/20 to-teal-600/20 text-emerald-500 border-emerald-500/30"
// // };

// // export const ProjectsSection = () => {
// //   const [showAll, setShowAll] = useState(false);
// //   const [activeFilter, setActiveFilter] = useState("All");
// //   const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
// //   const [hoveredProject, setHoveredProject] = useState(null);
// //   const [selectedVideo, setSelectedVideo] = useState(null);
// //   const videoRef = useRef(null);
// //   const sectionRef = useRef(null);
  
// //   const { scrollYProgress } = useScroll({
// //     target: sectionRef,
// //     offset: ["start end", "end start"]
// //   });
  
// //   const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
// //   const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.2, 0.1]);

// //   const filteredProjects = activeFilter === "All" 
// //     ? projects 
// //     : projects.filter(project => project.category === activeFilter);
  
// //   const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

// //   const categories = ["All", ...new Set(projects.map(project => project.category))];

// //   const handleFilterChange = (category) => {
// //     setActiveFilter(category);
// //     setShowAll(false);
// //     setIsMobileFilterOpen(false);
// //   };

// //   const handleVideoPlay = (project) => {
// //     setSelectedVideo(project);
// //   };

// //   const handleCloseVideo = () => {
// //     setSelectedVideo(null);
// //     if (videoRef.current) {
// //       videoRef.current.pause();
// //       videoRef.current.currentTime = 0;
// //     }
// //   };

// //   const ProjectHighlights = ({ highlights }) => (
// //     <div className="space-y-2">
// //       {highlights.map((highlight, index) => (
// //         <div key={index} className="flex items-center gap-2 text-sm">
// //           <div className="w-1.5 h-1.5 bg-primary rounded-full" />
// //           <span className="text-muted-foreground">{highlight}</span>
// //         </div>
// //       ))}
// //     </div>
// //   );

// //   return (
// //     <section 
// //       id="projects" 
// //       className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
// //       ref={sectionRef}
// //     >
// //       {/* Clean Background */}
// //       <div className="absolute inset-0 -z-10">
// //         <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
// //       </div>

// //       <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
// //         {/* Header */}
// //         <motion.div 
// //           className="text-center mb-16"
// //           initial={{ opacity: 0, y: 40 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8 }}
// //           viewport={{ once: true }}
// //         >
// //           <motion.div 
// //             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
// //             initial={{ scale: 0.8, opacity: 0 }}
// //             whileInView={{ scale: 1, opacity: 1 }}
// //             transition={{ delay: 0.2 }}
// //             viewport={{ once: true }}
// //           >
// //             <Sparkles className="h-4 w-4" />
// //             My Projects
// //           </motion.div>

// //           <motion.h2 
// //             className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.1 }}
// //             viewport={{ once: true }}
// //           >
// //             Project
// //             <span className="block text-primary">Portfolio</span>
// //           </motion.h2>

// //           <motion.p 
// //             className="text-lg text-muted-foreground max-w-2xl mx-auto"
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //             viewport={{ once: true }}
// //           >
// //             A collection of projects I've built to showcase my skills in full-stack development and modern web technologies.
// //           </motion.p>
// //         </motion.div>

// //         {/* Simple Filter */}
// //         <motion.div 
// //           className="flex justify-center mb-12"
// //           initial={{ opacity: 0, y: 30 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.6, delay: 0.3 }}
// //           viewport={{ once: true }}
// //         >
// //           <div className="inline-flex flex-wrap justify-center gap-2">
// //             {categories.map((category) => (
// //               <motion.button
// //                 key={category}
// //                 onClick={() => handleFilterChange(category)}
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
// //                   activeFilter === category
// //                     ? "bg-primary text-primary-foreground border-primary"
// //                     : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
// //                 }`}
// //               >
// //                 {category}
// //               </motion.button>
// //             ))}
// //           </div>
// //         </motion.div>

// //         {/* Projects Grid */}
// //         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
// //           <AnimatePresence mode="wait">
// //             {displayedProjects.map((project, index) => (
// //               <motion.div
// //                 key={project.id}
// //                 layout
// //                 initial={{ opacity: 0, y: 50 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, scale: 0.9 }}
// //                 transition={{ 
// //                   duration: 0.6, 
// //                   delay: index * 0.1,
// //                   type: "spring",
// //                   stiffness: 100
// //                 }}
// //                 className="group"
// //                 onMouseEnter={() => setHoveredProject(project.id)}
// //                 onMouseLeave={() => setHoveredProject(null)}
// //               >
// //                 <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
// //                   {/* Image/Video Section */}
// //                   <div className="relative h-48 overflow-hidden">
// //                     <motion.img
// //                       src={project.image}
// //                       alt={project.title}
// //                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
// //                       loading="lazy"
// //                     />
                    
// //                     {/* Status Badge */}
// //                     <div className="absolute top-3 right-3">
// //                       <div className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
// //                         project.status === "Live" 
// //                           ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
// //                           : "bg-amber-500/20 text-amber-600 border border-amber-500/30"
// //                       }`}>
// //                         {project.status}
// //                       </div>
// //                     </div>

// //                     {/* Category Badge */}
// //                     <div className="absolute top-3 left-3">
// //                       <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${categoryColors[project.category]}`}>
// //                         {project.category}
// //                       </span>
// //                     </div>

// //                     {/* Hover Actions */}
// //                     <motion.div 
// //                       className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
// //                       initial={{ opacity: 0 }}
// //                       animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
// //                     >
// //                       {/* Video Play Button */}
// //                       <motion.button
// //                         onClick={() => handleVideoPlay(project)}
// //                         whileHover={{ scale: 1.1 }}
// //                         whileTap={{ scale: 0.9 }}
// //                         className="p-3 rounded-full backdrop-blur-sm border bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300"
// //                       >
// //                         <Play size={20} />
// //                       </motion.button>
                      
// //                       {/* Code Button */}
// //                       <motion.a
// //                         href={project.githubUrl}
// //                         target="_blank"
// //                         rel="noopener noreferrer"
// //                         whileHover={{ scale: 1.1 }}
// //                         whileTap={{ scale: 0.9 }}
// //                         className={`p-3 rounded-full backdrop-blur-sm border transition-all duration-300 ${
// //                           project.githubUrl === "#" 
// //                             ? "bg-gray-500/50 text-gray-300 border-gray-500/30 cursor-not-allowed"
// //                             : "bg-white/20 text-white border-white/30 hover:bg-white/30"
// //                         }`}
// //                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
// //                       >
// //                         <Code size={20} />
// //                       </motion.a>
// //                     </motion.div>
// //                   </div>

// //                   {/* Content Section */}
// //                   <div className="p-6 flex-1 flex flex-col">
// //                     <div className="flex items-start justify-between mb-3">
// //                       <h3 className="text-xl font-bold text-foreground">
// //                         {project.title}
// //                       </h3>
// //                       {project.featured && (
// //                         <motion.div 
// //                           className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30"
// //                           initial={{ scale: 0 }}
// //                           animate={{ scale: 1 }}
// //                           transition={{ delay: index * 0.1 + 0.3 }}
// //                         >
// //                           <Star size={12} className="fill-amber-500" /> 
// //                           Featured
// //                         </motion.div>
// //                       )}
// //                     </div>

// //                     <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
// //                       {project.description}
// //                     </p>

// //                     {/* Key Features */}
// //                     <div className="mb-4">
// //                       <ProjectHighlights highlights={project.highlights} />
// //                     </div>

// //                     {/* Tech Stack */}
// //                     <div className="flex flex-wrap gap-2 mb-4">
// //                       {project.tags.map((tag, tagIndex) => (
// //                         <motion.span
// //                           key={tagIndex}
// //                           initial={{ opacity: 0, scale: 0.8 }}
// //                           animate={{ opacity: 1, scale: 1 }}
// //                           transition={{ delay: index * 0.1 + tagIndex * 0.05 + 0.4 }}
// //                           className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"
// //                         >
// //                           {tag}
// //                         </motion.span>
// //                       ))}
// //                     </div>

// //                     {/* Action Buttons */}
// //                     <div className="flex gap-3 pt-4 border-t border-border">
// //                       <motion.a
// //                         href={project.demoUrl}
// //                         target="_blank"
// //                         rel="noopener noreferrer"
// //                         whileHover={{ scale: 1.02 }}
// //                         whileTap={{ scale: 0.98 }}
// //                         className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
// //                           project.demoUrl === "#"
// //                             ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
// //                             : "bg-primary text-primary-foreground hover:bg-primary/90"
// //                         }`}
// //                         onClick={(e) => project.demoUrl === "#" && e.preventDefault()}
// //                       >
// //                         <Eye size={16} />
// //                         {project.demoUrl === "#" ? "Coming Soon" : "Live Demo"}
// //                       </motion.a>
                      
// //                       <motion.a
// //                         href={project.githubUrl}
// //                         target="_blank"
// //                         rel="noopener noreferrer"
// //                         whileHover={{ scale: 1.02 }}
// //                         whileTap={{ scale: 0.98 }}
// //                         className={`inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all duration-300 ${
// //                           project.githubUrl === "#"
// //                             ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
// //                             : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
// //                         }`}
// //                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
// //                       >
// //                         <Github size={16} />
// //                         Code
// //                       </motion.a>
// //                     </div>
// //                   </div>

// //                   {/* Accent Border */}
// //                   <div className={`h-1 bg-gradient-to-r ${project.accentColor}`} />
// //                 </div>
// //               </motion.div>
// //             ))}
// //           </AnimatePresence>
// //         </div>

// //         {/* Load More */}
// //         {filteredProjects.length > 3 && (
// //           <motion.div 
// //             className="text-center mt-16"
// //             initial={{ opacity: 0, y: 30 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.6, delay: 0.4 }}
// //             viewport={{ once: true }}
// //           >
// //             <motion.button
// //               onClick={() => setShowAll(!showAll)}
// //               whileHover={{ scale: 1.05 }}
// //               whileTap={{ scale: 0.95 }}
// //               className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium transition-all duration-300 ${
// //                 showAll
// //                   ? "bg-muted text-foreground border border-border"
// //                   : "bg-primary text-primary-foreground hover:bg-primary/90"
// //               }`}
// //             >
// //               {showAll ? (
// //                 <>
// //                   <ChevronUp size={18} />
// //                   Show Less
// //                 </>
// //               ) : (
// //                 <>
// //                   View More Projects
// //                   <ArrowRight size={18} />
// //                 </>
// //               )}
// //             </motion.button>
// //           </motion.div>
// //         )}

// //         {/* Simple CTA */}
// //         <motion.div 
// //           className="text-center mt-20"
// //           initial={{ opacity: 0, y: 40 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8 }}
// //           viewport={{ once: true }}
// //         >
// //           <div className="bg-background border border-border rounded-2xl p-12 max-w-4xl mx-auto">
// //             <motion.div
// //               initial={{ scale: 0 }}
// //               whileInView={{ scale: 1 }}
// //               transition={{ delay: 0.2 }}
// //               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
// //             >
// //               <Zap className="h-4 w-4" />
// //               Get In Touch
// //             </motion.div>

// //             <h3 className="text-2xl md:text-3xl font-bold mb-4">Like what you see?</h3>
// //             <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
// //               I'm always open to discussing new opportunities and interesting projects.
// //             </p>
            
// //             <div className="flex flex-col sm:flex-row justify-center gap-4">
// //               <motion.a
// //                 href="#contact"
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
// //               >
// //                 Contact Me
// //                 <ArrowRight size={18} />
// //               </motion.a>
              
// //               <motion.a
// //                 href="https://github.com/sahilmd01"
// //                 target="_blank"
// //                 rel="noopener noreferrer"
// //                 whileHover={{ scale: 1.05 }}
// //                 whileTap={{ scale: 0.95 }}
// //                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium border border-border text-foreground hover:border-primary hover:bg-primary/5 transition-all duration-300"
// //               >
// //                 <Github size={18} />
// //                 View GitHub
// //               </motion.a>
// //             </div>
// //           </div>
// //         </motion.div>
// //       </div>

// //       {/* Video Modal */}
// //       <AnimatePresence>
// //         {selectedVideo && (
// //           <motion.div
// //             initial={{ opacity: 0 }}
// //             animate={{ opacity: 1 }}
// //             exit={{ opacity: 0 }}
// //             className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
// //             onClick={handleCloseVideo}
// //           >
// //             <motion.div
// //               initial={{ scale: 0.8, opacity: 0 }}
// //               animate={{ scale: 1, opacity: 1 }}
// //               exit={{ scale: 0.8, opacity: 0 }}
// //               transition={{ type: "spring", damping: 25 }}
// //               className="relative bg-background rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[80vh]"
// //               onClick={(e) => e.stopPropagation()}
// //             >
// //               {/* Modal Header */}
// //               <div className="flex items-center justify-between p-6 border-b border-border">
// //                 <div>
// //                   <h3 className="text-xl font-bold text-foreground">
// //                     {selectedVideo.title} Demo
// //                   </h3>
// //                   <p className="text-muted-foreground text-sm">
// //                     {selectedVideo.category}
// //                   </p>
// //                 </div>
// //                 <motion.button
// //                   onClick={handleCloseVideo}
// //                   whileHover={{ scale: 1.1 }}
// //                   whileTap={{ scale: 0.9 }}
// //                   className="p-2 rounded-full hover:bg-muted transition-colors duration-200"
// //                 >
// //                   <X size={24} />
// //                 </motion.button>
// //               </div>

// //               {/* Video Player */}
// //               <div className="aspect-video bg-black">
// //                 <video
// //                   ref={videoRef}
// //                   src={selectedVideo.video}
// //                   controls
// //                   autoPlay
// //                   className="w-full h-full object-contain"
// //                   onEnded={handleCloseVideo}
// //                 >
// //                   Your browser does not support the video tag.
// //                 </video>
// //               </div>

// //               {/* Modal Footer */}
// //               <div className="p-6 border-t border-border">
// //                 <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
// //                   <p className="text-muted-foreground text-sm flex-1">
// //                     Watch the demo of {selectedVideo.title} in action
// //                   </p>
// //                   <div className="flex gap-3">
// //                     <motion.a
// //                       href={selectedVideo.demoUrl}
// //                       target="_blank"
// //                       rel="noopener noreferrer"
// //                       whileHover={{ scale: 1.05 }}
// //                       whileTap={{ scale: 0.95 }}
// //                       className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
// //                         selectedVideo.demoUrl === "#"
// //                           ? "bg-muted text-muted-foreground cursor-not-allowed border border-border"
// //                           : "bg-primary text-primary-foreground hover:bg-primary/90"
// //                       }`}
// //                       onClick={(e) => selectedVideo.demoUrl === "#" && e.preventDefault()}
// //                     >
// //                       Visit Live Site
// //                     </motion.a>
// //                     <motion.a
// //                       href={selectedVideo.githubUrl}
// //                       target="_blank"
// //                       rel="noopener noreferrer"
// //                       whileHover={{ scale: 1.05 }}
// //                       whileTap={{ scale: 0.95 }}
// //                       className={`px-6 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
// //                         selectedVideo.githubUrl === "#"
// //                           ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
// //                           : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
// //                       }`}
// //                       onClick={(e) => selectedVideo.githubUrl === "#" && e.preventDefault()}
// //                     >
// //                       View Code
// //                     </motion.a>
// //                   </div>
// //                 </div>
// //               </div>
// //             </motion.div>
// //           </motion.div>
// //         )}
// //       </AnimatePresence>
// //     </section>
// //   );
// // };





// import { ArrowRight, ExternalLink, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Award, Zap, Play, Eye, Calendar, Users, X } from "lucide-react";
// import { useState, useRef } from "react";
// import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

// const projects = [
//   {
//     id: 1,
//     title: "MedCortex",
//     category: "Healthcare AI",
//     description:
//       "AI diagnostic intelligence system combining disease prediction models, skin disease classification using ResNet18, a RAG-powered medical assistant, and a medicine recommendation system.",
//     image: "/projects/project1.png",
//     video: "",
//     tags: [
//       "Python",
//       "PyTorch",
//       "FastAPI",
//       "LangChain",
//       "LightGBM",
//       "Optuna"
//     ],
//     demoUrl: "#",
//     githubUrl: "#",
//     featured: true,
//     accentColor: "from-red-500 to-rose-600",
//     status: "Live",
//     highlights: [
//       "Disease prediction using 4.9K medical records",
//       "Skin disease classifier with ResNet18",
//       "Optuna tuned ensemble model",
//       "RAG medical assistant",
//       "Medicine recommendation system"
//     ]
//   },
//   {
//     id: 2,
//     title: "PropPulse",
//     category: "Data Science",
//     description:
//       "Real estate analytics and recommendation engine predicting housing prices and recommending properties using machine learning.",
//     image: "/projects/project2.png",
//     video: "",
//     tags: [
//       "Python",
//       "Scikit-learn",
//       "Random Forest",
//       "Pandas",
//       "Plotly"
//     ],
//     demoUrl: "#",
//     githubUrl: "#",
//     featured: true,
//     accentColor: "from-indigo-500 to-purple-600",
//     status: "Live",
//     highlights: [
//       "Random Forest price prediction (R² = 0.90)",
//       "Advanced feature engineering pipeline",
//       "Interactive real estate analytics dashboard",
//       "Property recommendation system"
//     ]
//   },
//   {
//     id: 3,
//     title: "DocMind",
//     category: "Generative AI",
//     description:
//       "Multi-agent RAG document intelligence system enabling semantic search and natural language queries across documents.",
//     image: "/projects/project3.png",
//     video: "",
//     tags: [
//       "Python",
//       "FastAPI",
//       "LangGraph",
//       "ChromaDB",
//       "Embeddings",
//       "RAG"
//     ],
//     demoUrl: "#",
//     githubUrl: "#",
//     featured: true,
//     accentColor: "from-amber-500 to-orange-600",
//     status: "Live",
//     highlights: [
//       "Multi-agent architecture using LangGraph",
//       "Semantic document search",
//       "Vector database retrieval pipeline",
//       "Real-time document question answering"
//     ]
//   }
// ];

// const categoryColors = {
//   "Healthcare AI": "from-red-500/20 to-rose-600/20 text-red-500 border-red-500/30",
//   "Data Science": "from-indigo-500/20 to-purple-600/20 text-indigo-500 border-indigo-500/30",
//   "Generative AI": "from-amber-500/20 to-orange-600/20 text-amber-500 border-amber-500/30",
//   "Agentic AI": "from-cyan-500/20 to-blue-600/20 text-cyan-500 border-cyan-500/30",
//   "Legal AI": "from-violet-500/20 to-purple-600/20 text-violet-500 border-violet-500/30",
//   "Voice AI": "from-sky-500/20 to-blue-600/20 text-sky-500 border-sky-500/30",
//   "AI Platform": "from-emerald-500/20 to-teal-600/20 text-emerald-500 border-emerald-500/30"
// };

// export const ProjectsSection = () => {
//   const [showAll, setShowAll] = useState(false);
//   const [activeFilter, setActiveFilter] = useState("All");
//   const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
//   const [hoveredProject, setHoveredProject] = useState(null);
//   const [selectedVideo, setSelectedVideo] = useState(null);
//   const videoRef = useRef(null);
//   const sectionRef = useRef(null);
  
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ["start end", "end start"]
//   });
  
//   const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
//   const opacityBg = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.2, 0.1]);

//   const filteredProjects = activeFilter === "All" 
//     ? projects 
//     : projects.filter(project => project.category === activeFilter);
  
//   const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

//   const categories = ["All", ...new Set(projects.map(project => project.category))];

//   const handleFilterChange = (category) => {
//     setActiveFilter(category);
//     setShowAll(false);
//     setIsMobileFilterOpen(false);
//   };

//   const handleVideoPlay = (project) => {
//     setSelectedVideo(project);
//   };

//   const handleCloseVideo = () => {
//     setSelectedVideo(null);
//     if (videoRef.current) {
//       videoRef.current.pause();
//       videoRef.current.currentTime = 0;
//     }
//   };

//   const ProjectHighlights = ({ highlights }) => (
//     <div className="space-y-2">
//       {highlights.map((highlight, index) => (
//         <div key={index} className="flex items-center gap-2 text-sm">
//           <div className="w-1.5 h-1.5 bg-primary rounded-full" />
//           <span className="text-muted-foreground">{highlight}</span>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <section 
//       id="projects" 
//       className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
//       ref={sectionRef}
//     >
//       {/* Clean Background */}
//       <div className="absolute inset-0 -z-10">
//         <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
//       </div>

//       <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
//         {/* Header */}
//         <motion.div 
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <motion.div 
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
//             initial={{ scale: 0.8, opacity: 0 }}
//             whileInView={{ scale: 1, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             <Sparkles className="h-4 w-4" />
//             My Projects
//           </motion.div>

//           <motion.h2 
//             className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.1 }}
//             viewport={{ once: true }}
//           >
//             Project
//             <span className="block text-primary">Portfolio</span>
//           </motion.h2>

//           <motion.p 
//             className="text-lg text-muted-foreground max-w-2xl mx-auto"
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             viewport={{ once: true }}
//           >
//             A collection of projects I've built to showcase my skills in full-stack development and modern web technologies.
//           </motion.p>
//         </motion.div>

//         {/* Simple Filter */}
//         <motion.div 
//           className="flex justify-center mb-12"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           viewport={{ once: true }}
//         >
//           <div className="inline-flex flex-wrap justify-center gap-2">
//             {categories.map((category) => (
//               <motion.button
//                 key={category}
//                 onClick={() => handleFilterChange(category)}
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
//                   activeFilter === category
//                     ? "bg-primary text-primary-foreground border-primary"
//                     : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
//                 }`}
//               >
//                 {category}
//               </motion.button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Projects Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
//           <AnimatePresence mode="wait">
//             {displayedProjects.map((project, index) => (
//               <motion.div
//                 key={project.id}
//                 layout
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 transition={{ 
//                   duration: 0.6, 
//                   delay: index * 0.1,
//                   type: "spring",
//                   stiffness: 100
//                 }}
//                 className="group"
//                 onMouseEnter={() => setHoveredProject(project.id)}
//                 onMouseLeave={() => setHoveredProject(null)}
//               >
//                 <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
//                   {/* Image/Video Section */}
//                   <div className="relative h-48 overflow-hidden bg-muted">
//                     <motion.img
//                       src={project.image}
//                       alt={project.title}
//                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                       loading="lazy"
//                     />
                    
//                     {/* Status Badge */}
//                     <div className="absolute top-3 right-3">
//                       <div className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
//                         project.status === "Live" 
//                           ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
//                           : "bg-amber-500/20 text-amber-600 border border-amber-500/30"
//                       }`}>
//                         {project.status}
//                       </div>
//                     </div>

//                     {/* Category Badge */}
//                     <div className="absolute top-3 left-3">
//                       <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${categoryColors[project.category]}`}>
//                         {project.category}
//                       </span>
//                     </div>

//                     {/* Hover Actions */}
//                     <motion.div 
//                       className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                       initial={{ opacity: 0 }}
//                       animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
//                     >
//                       {/* Video Play Button */}
//                       <motion.button
//                         onClick={() => handleVideoPlay(project)}
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         className="p-3 rounded-full backdrop-blur-sm border bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300"
//                       >
//                         <Play size={20} />
//                       </motion.button>
                      
//                       {/* Code Button */}
//                       <motion.a
//                         href={project.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         whileHover={{ scale: 1.1 }}
//                         whileTap={{ scale: 0.9 }}
//                         className={`p-3 rounded-full backdrop-blur-sm border transition-all duration-300 ${
//                           project.githubUrl === "#" 
//                             ? "bg-gray-500/50 text-gray-300 border-gray-500/30 cursor-not-allowed"
//                             : "bg-white/20 text-white border-white/30 hover:bg-white/30"
//                         }`}
//                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
//                       >
//                         <Code size={20} />
//                       </motion.a>
//                     </motion.div>
//                   </div>

//                   {/* Content Section */}
//                   <div className="p-6 flex-1 flex flex-col">
//                     <div className="flex items-start justify-between mb-3">
//                       <h3 className="text-xl font-bold text-foreground">
//                         {project.title}
//                       </h3>
//                       {project.featured && (
//                         <motion.div 
//                           className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30"
//                           initial={{ scale: 0 }}
//                           animate={{ scale: 1 }}
//                           transition={{ delay: index * 0.1 + 0.3 }}
//                         >
//                           <Star size={12} className="fill-amber-500" /> 
//                           Featured
//                         </motion.div>
//                       )}
//                     </div>

//                     <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-1">
//                       {project.description}
//                     </p>

//                     {/* Key Features */}
//                     <div className="mb-4">
//                       <ProjectHighlights highlights={project.highlights} />
//                     </div>

//                     {/* Tech Stack */}
//                     <div className="flex flex-wrap gap-2 mb-4">
//                       {project.tags.map((tag, tagIndex) => (
//                         <motion.span
//                           key={tagIndex}
//                           initial={{ opacity: 0, scale: 0.8 }}
//                           animate={{ opacity: 1, scale: 1 }}
//                           transition={{ delay: index * 0.1 + tagIndex * 0.05 + 0.4 }}
//                           className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"
//                         >
//                           {tag}
//                         </motion.span>
//                       ))}
//                     </div>

//                     {/* Action Buttons */}
//                     <div className="flex gap-3 pt-4 border-t border-border mt-auto">
//                       <motion.a
//                         href={project.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         whileHover={{ scale: 1.02 }}
//                         whileTap={{ scale: 0.98 }}
//                         className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all duration-300 ${
//                           project.githubUrl === "#"
//                             ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
//                             : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
//                         }`}
//                         onClick={(e) => project.githubUrl === "#" && e.preventDefault()}
//                       >
//                         <Github size={16} />
//                         View Code
//                       </motion.a>
//                     </div>
//                   </div>

//                   {/* Accent Border */}
//                   <div className={`h-1 bg-gradient-to-r ${project.accentColor}`} />
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* Load More */}
//         {filteredProjects.length > 3 && (
//           <motion.div 
//             className="text-center mt-16"
//             initial={{ opacity: 0, y: 30 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             viewport={{ once: true }}
//           >
//             <motion.button
//               onClick={() => setShowAll(!showAll)}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium transition-all duration-300 ${
//                 showAll
//                   ? "bg-muted text-foreground border border-border"
//                   : "bg-primary text-primary-foreground hover:bg-primary/90"
//               }`}
//             >
//               {showAll ? (
//                 <>
//                   <ChevronUp size={18} />
//                   Show Less
//                 </>
//               ) : (
//                 <>
//                   View More Projects
//                   <ArrowRight size={18} />
//                 </>
//               )}
//             </motion.button>
//           </motion.div>
//         )}

//         {/* Simple CTA */}
//         <motion.div 
//           className="text-center mt-20"
//           initial={{ opacity: 0, y: 40 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="bg-background border border-border rounded-2xl p-12 max-w-4xl mx-auto">
//             <motion.div
//               initial={{ scale: 0 }}
//               whileInView={{ scale: 1 }}
//               transition={{ delay: 0.2 }}
//               className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
//             >
//               <Zap className="h-4 w-4" />
//               Get In Touch
//             </motion.div>

//             <h3 className="text-2xl md:text-3xl font-bold mb-4">Like what you see?</h3>
//             <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
//               I'm always open to discussing new opportunities and interesting projects.
//             </p>
            
//             <div className="flex flex-col sm:flex-row justify-center gap-4">
//               <motion.a
//                 href="#contact"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
//               >
//                 Contact Me
//                 <ArrowRight size={18} />
//               </motion.a>
              
//               <motion.a
//                 href="https://github.com/NeuroNaman"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium border border-border text-foreground hover:border-primary hover:bg-primary/5 transition-all duration-300"
//               >
//                 <Github size={18} />
//                 View GitHub
//               </motion.a>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Video Modal */}
//       <AnimatePresence>
//         {selectedVideo && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
//             onClick={handleCloseVideo}
//           >
//             <motion.div
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               exit={{ scale: 0.8, opacity: 0 }}
//               transition={{ type: "spring", damping: 25 }}
//               className="relative bg-background rounded-2xl overflow-hidden shadow-2xl max-w-4xl w-full max-h-[80vh]"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Modal Header */}
//               <div className="flex items-center justify-between p-6 border-b border-border">
//                 <div>
//                   <h3 className="text-xl font-bold text-foreground">
//                     {selectedVideo.title} Demo
//                   </h3>
//                   <p className="text-muted-foreground text-sm">
//                     {selectedVideo.category}
//                   </p>
//                 </div>
//                 <motion.button
//                   onClick={handleCloseVideo}
//                   whileHover={{ scale: 1.1 }}
//                   whileTap={{ scale: 0.9 }}
//                   className="p-2 rounded-full hover:bg-muted transition-colors duration-200"
//                 >
//                   <X size={24} />
//                 </motion.button>
//               </div>

//               {/* Video Player */}
//               <div className="aspect-video bg-black">
//                 <video
//                   ref={videoRef}
//                   src={selectedVideo.video}
//                   controls
//                   autoPlay
//                   className="w-full h-full object-contain"
//                   onEnded={handleCloseVideo}
//                 >
//                   Your browser does not support the video tag.
//                 </video>
//               </div>

//               {/* Modal Footer */}
//               <div className="p-6 border-t border-border">
//                 <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
//                   <p className="text-muted-foreground text-sm flex-1">
//                     Watch the demo of {selectedVideo.title} in action
//                   </p>
//                   <div className="flex gap-3">
//                     <motion.a
//                       href={selectedVideo.githubUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className={`px-6 py-2 rounded-lg text-sm font-medium border transition-all duration-300 ${
//                         selectedVideo.githubUrl === "#"
//                           ? "bg-muted text-muted-foreground cursor-not-allowed border-border"
//                           : "bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
//                       }`}
//                       onClick={(e) => selectedVideo.githubUrl === "#" && e.preventDefault()}
//                     >
//                       View Code
//                     </motion.a>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// };





import { ArrowRight, Github, ChevronUp, Star, Code, ChevronDown, MoveRight, Filter, Sparkles, Zap, Eye, Calendar, Users } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "MedCortex",
    category: "Healthcare AI",
    description:
      "AI diagnostic intelligence system featuring disease prediction, ResNet18 skin classification, a RAG medical assistant, and medicine recommendations.",
    image: "/projects/image4.png",
    tags: [
      "Python",
      "PyTorch",
      "FastAPI",
      "LangChain",
      "LightGBM",
      "Optuna"
    ],
    githubUrl: "https://github.com/NeuroNaman",
    featured: true,
    accentColor: "from-red-500 to-rose-600",
    status: "Live",
    highlights: [
      "Disease prediction using 4.9K medical records",
      "Skin disease classifier with ResNet18",
      "Optuna tuned ensemble model",
      "RAG medical assistant",
      "Medicine recommendation system"
    ]
  },
  {
    id: 2,
    title: "PropPulse",
    category: "Data Science",
    description:
      "Real estate analytics engine predicting housing prices and recommending properties using advanced machine learning pipelines.",
    image: "/projects/image.png",
    tags: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Pandas",
      "Plotly"
    ],
    githubUrl: "https://github.com/NeuroNaman",
    featured: true,
    accentColor: "from-indigo-500 to-purple-600",
    status: "Live",
    highlights: [
      "Random Forest price prediction (R² = 0.90)",
      "Advanced feature engineering pipeline",
      "Interactive real estate analytics dashboard",
      "Property recommendation system"
    ]
  },
  {
    id: 3,
    title: "DocMind",
    category: "Generative AI",
    description:
      "Multi-agent RAG document intelligence system enabling semantic search and rapid natural language queries across complex documents.",
    image: "/projects/image1.png",
    tags: [
      "Python",
      "FastAPI",
      "LangGraph",
      "ChromaDB",
      "Embeddings",
      "RAG"
    ],
    githubUrl: "https://github.com/NeuroNaman",
    featured: true,
    accentColor: "from-amber-500 to-orange-600",
    status: "Live",
    highlights: [
      "Multi-agent architecture using LangGraph",
      "Semantic document search",
      "Vector database retrieval pipeline",
      "Real-time document question answering"
    ]
  }
];

const categoryColors = {
  "Healthcare AI": "from-red-500/20 to-rose-600/20 text-red-500 border-red-500/30",
  "Data Science": "from-indigo-500/20 to-purple-600/20 text-indigo-500 border-indigo-500/30",
  "Generative AI": "from-amber-500/20 to-orange-600/20 text-amber-500 border-amber-500/30"
};

export const ProjectsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  
  const displayedProjects = showAll ? filteredProjects : filteredProjects.slice(0, 3);

  const categories = ["All", ...new Set(projects.map(project => project.category))];

  const handleFilterChange = (category) => {
    setActiveFilter(category);
    setShowAll(false);
  };

  const ProjectHighlights = ({ highlights }) => (
    <div className="space-y-2">
      {highlights.map((highlight, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
          <span className="text-muted-foreground">{highlight}</span>
        </div>
      ))}
    </div>
  );

  return (
    <section 
      id="projects" 
      className="relative min-h-screen py-20 md:py-32 overflow-hidden bg-gradient-to-br from-background via-background to-primary/5"
    >
      {/* Clean Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative">
        {/* Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Sparkles className="h-4 w-4" />
            My Projects
          </motion.div>

          <motion.h2 
            className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Project
            <span className="block text-primary">Portfolio</span>
          </motion.h2>

          <motion.p 
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A collection of projects I've built to showcase my skills in full-stack development and modern web technologies.
          </motion.p>
        </motion.div>

        {/* Simple Filter */}
        <motion.div 
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => handleFilterChange(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                  activeFilter === category
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className="group"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative bg-background border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 h-full flex flex-col">
                  
                  {/* Image Section */}
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    
                    {/* Status Badge */}
                    <div className="absolute top-3 right-3">
                      <div className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                        project.status === "Live" 
                          ? "bg-emerald-500/20 text-emerald-600 border border-emerald-500/30"
                          : "bg-amber-500/20 text-amber-600 border border-amber-500/30"
                      }`}>
                        {project.status}
                      </div>
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border ${categoryColors[project.category]}`}>
                        {project.category}
                      </span>
                    </div>

                    {/* Hover Actions */}
                    <motion.div 
                      className="absolute inset-0 bg-black/50 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0 }}
                    >
                      {/* Code Button Overlay */}
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-3 rounded-full backdrop-blur-sm border transition-all duration-300 bg-white/20 text-white border-white/30 hover:bg-white/30"
                      >
                        <Code size={20} />
                      </motion.a>
                    </motion.div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-foreground">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <motion.div 
                          className="flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/20 text-amber-600 text-xs font-medium border border-amber-500/30"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + 0.3 }}
                        >
                          <Star size={12} className="fill-amber-500" /> 
                          Featured
                        </motion.div>
                      )}
                    </div>

                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Features */}
                    <div className="mb-6">
                      <ProjectHighlights highlights={project.highlights} />
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tagIndex}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + tagIndex * 0.05 + 0.4 }}
                          className="px-3 py-1 rounded-lg bg-primary/10 text-primary text-xs font-medium border border-primary/20"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-border mt-auto">
                      <motion.a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium border transition-all duration-300 bg-background text-foreground border-border hover:border-primary hover:bg-primary/5"
                      >
                        <Github size={16} />
                        View Code
                      </motion.a>
                    </div>
                  </div>

                  {/* Accent Border */}
                  <div className={`h-1 bg-gradient-to-r ${project.accentColor}`} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More */}
        {filteredProjects.length > 3 && (
          <motion.div 
            className="text-center mt-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-medium transition-all duration-300 ${
                showAll
                  ? "bg-muted text-foreground border border-border"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {showAll ? (
                <>
                  <ChevronUp size={18} />
                  Show Less
                </>
              ) : (
                <>
                  View More Projects
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </motion.div>
        )}

        {/* Simple CTA */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-background border border-border rounded-2xl p-12 max-w-4xl mx-auto">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <Zap className="h-4 w-4" />
              Get In Touch
            </motion.div>

            <h3 className="text-2xl md:text-3xl font-bold mb-4">Like what you see?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              I'm always open to discussing new opportunities and interesting projects.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300"
              >
                Contact Me
                <ArrowRight size={18} />
              </motion.a>
              
              <motion.a
                href="https://github.com/NeuroNaman"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-medium border border-border text-foreground hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                <Github size={18} />
                View GitHub
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};