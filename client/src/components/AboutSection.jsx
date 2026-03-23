

import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Code,
  User,
  Download,
  Calendar,
  Sparkles,
  Target,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const AboutSection = () => {

  const [activeTab, setActiveTab] = useState("personal");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [counter, setCounter] = useState(0);

  const achievements = [
    { number: "30", label: "AI Projects", icon: <Briefcase className="h-5 w-5" />, suffix: "+" },
    { number: "18", label: "Models Built", icon: <Target className="h-5 w-5" />, suffix: "+" },
    { number: "12", label: "ML Systems", icon: <Code className="h-5 w-5" />, suffix: "+" },
    { number: "AI", label: "Focus", icon: <Sparkles className="h-5 w-5" />, suffix: "" }
  ];

  const techStack = [
    {
      category: "AI / ML",
      items: ["Machine Learning", "Deep Learning", "NLP", "Generative AI", "Agentic AI"]
    },
    {
      category: "Backend",
      items: ["Python", "FastAPI", "Flask", "Django", "REST APIs"]
    },
    {
      category: "Data & Tools",
      items: ["Pandas", "NumPy", "Scikit-learn", "TensorFlow", "PyTorch"]
    }
  ];

  const features = [
    "AI & Machine Learning Development",
    "End-to-End ML Pipelines",
    "Generative AI Applications",
    "Scalable Backend Systems",
    "Clean Production Code",
    "Fast Experimentation"
  ];

  const socialLinks = [
    { icon: <Github className="h-5 w-5" />, href: "https://github.com/NeuroNaman" },
    { icon: <Linkedin className="h-5 w-5" />, href: "https://www.linkedin.com/in/naman-nanda-dev/" },
    { icon: <Twitter className="h-5 w-5" />, href: "https://twitter.com/proxy" },
    { icon: <Mail className="h-5 w-5" />, href: "mailto:naman.codewizard@gmail.com" }
  ];

  const tabContent = {
    personal:
      "I enjoy building intelligent systems that solve real-world problems using Artificial Intelligence and Machine Learning. I spend most of my time exploring new AI technologies and experimenting with models.",

    professional:
      "Built 30+ AI and machine learning projects including 18 trained models and 12 complete end-to-end systems. My work focuses on practical AI applications and scalable backend systems.",

    approach:
      "My workflow focuses on understanding data, training efficient models, and deploying AI systems into production using modern engineering practices."
  };

  useEffect(() => {
    const handleMouseMove = e =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setCounter(prev => (prev + 1) % 4), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/NamanResumeFinal.pdf";
    link.download = "Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="about"
      className="relative py-20 px-6 bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          style={{
            transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
          }}
        />
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <div className="container mx-auto max-w-7xl relative">

        {/* HEADER */}

        <div className="text-center mb-16">

          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="font-semibold text-primary">ABOUT ME</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Transforming
            </span>
            <span className="block text-primary">Ideas Into AI Systems</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building intelligent solutions combining
            <span className="text-primary font-semibold"> AI, data, and software engineering</span>
          </p>

        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

          {/* LEFT COLUMN */}

          <div className="xl:col-span-2 space-y-8">

            {/* ABOUT CARD */}

            <div className="bg-card/50 border border-border rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

              <div className="flex flex-col md:flex-row items-center gap-8">

                <div className="w-52 h-60 rounded-3xl overflow-hidden border-4 border-primary/20 shadow-xl">
                    <img 
                      src="/naman.png" 
                      alt="Naman Nanda" 
                      className="w-full h-full object-cover object-[center_30%]"
                    />
                  </div>

                <div className="flex-1 text-center md:text-left">

                  <h2 className="text-3xl font-bold">Naman Nanda</h2>
                  <p className="text-primary font-semibold mb-4">
                    AI / Machine Learning Engineer
                  </p>

                  <div className="grid grid-cols-2 gap-4">

                    {achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-xl border border-border ${
                          counter === index ? "bg-primary/10 border-primary/50" : "bg-background/50"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {achievement.icon}
                          <div>
                            <div className="font-bold">
                              {achievement.number}
                              {achievement.suffix}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {achievement.label}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                  </div>

                </div>

              </div>

              {/* TABS */}

              <div className="flex border-b border-border mt-6 mb-6">
                {["personal", "professional", "approach"].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-3 font-medium ${
                      activeTab === tab
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-muted-foreground text-lg"
                >
                  {tabContent[activeTab]}
                </motion.p>
              </AnimatePresence>

            </div>

            {/* TECH STACK */}

            <div className="bg-card/50 border border-border rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Code className="h-6 w-6 text-primary"/> Tech Stack
              </h3>

              <div className="grid md:grid-cols-3 gap-6">

                {techStack.map((stack, index) => (
                  <div key={index} className="p-6 border border-border rounded-2xl">

                    <h4 className="font-semibold text-lg mb-4">{stack.category}</h4>

                    <div className="space-y-2">
                      {stack.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-muted-foreground">
                          <div className="w-2 h-2 bg-primary rounded-full"/>
                          {item}
                        </div>
                      ))}
                    </div>

                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* RIGHT COLUMN */}

          <div className="space-y-8">

            {/* CONTACT */}

            <div className="bg-card/50 border border-border rounded-3xl p-8 backdrop-blur-xl shadow-2xl">

              <h3 className="text-2xl font-bold mb-6 text-center">Let's Work Together</h3>

              <button
                onClick={handleDownload}
                className="w-full p-4 bg-primary text-primary-foreground rounded-xl font-semibold mb-4"
              >
                <Download className="inline mr-2"/> Download Resume
              </button>

              <div className="flex justify-center gap-4 mt-4">

                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href}
                     className="p-3 bg-background rounded-lg hover:text-primary transition">
                    {social.icon}
                  </a>
                ))}

              </div>

            </div>

            {/* FEATURES */}

            <div className="bg-card/50 border border-border rounded-3xl p-6 backdrop-blur-xl shadow-2xl">

              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-primary"/> Why Choose Me
              </h3>

              <div className="space-y-3">

                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full"/>
                    {feature}
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};