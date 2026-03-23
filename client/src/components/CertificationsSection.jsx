import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, X, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "OCI 2025 Generative AI Professional",
    issuer: "Oracle University",
    year: "2025",
    image: "projects/certificates/oracle-genai.png",
    link: "#",
  },
  {
    title: "Placement Ace Java Bootcamp",
    issuer: "Lovely Professional University",
    year: "2025",
    image: "projects/certificates/lpu-java.png",
    link: "#",
  },
  {
    title: "OCI AI Foundations Associate",
    issuer: "Oracle University",
    year: "2025",
    image: "projects/certificates/oracle-ai-foundations.png",
    link: "#",
  },
  {
    title: "GenAI Data Analytics Job Simulation",
    issuer: "Tata Forage",
    year: "2025",
    image: "projects/certificates/tata-forage.png",
    link: "#",
  },
  {
    title: "Data Science with Generative AI",
    issuer: "Physics Wallah + NSDC",
    year: "2025",
    image: "projects/certificates/pw-genai.png",
    link: "#",
  },
  {
    title: "Master Generative AI Tools",
    issuer: "Infosys Springboard",
    year: "2025",
    image: "projects/certificates/infosys-genai.png",
    link: "#",
  },
];

export const CertificationsSection = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section
      id="certifications"
      className="relative py-32 px-6 bg-gradient-to-b from-background via-background to-secondary/10"
    >
      <div className="container mx-auto max-w-7xl">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="flex justify-center mb-4">
            <Award className="text-primary" size={30} />
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Certifications
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Professional certifications validating my expertise in Artificial Intelligence,
            Machine Learning, Data Science and modern software engineering.
          </p>
        </motion.div>

        {/* GRID */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {certifications.map((cert, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative bg-card/70 backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedCert(cert)}
            >

              {/* IMAGE */}

              <div className="overflow-hidden">

                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                />

              </div>

              {/* CONTENT */}

              <div className="p-6">

                <h3 className="font-semibold text-lg mb-2">
                  {cert.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {cert.issuer}
                </p>

                <span className="text-primary text-xs mt-1 block">
                  {cert.year}
                </span>

              </div>

              {/* HOVER BORDER */}

              <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/40 transition-all duration-500" />

            </motion.div>

          ))}

        </div>
      </div>

      {/* MODAL */}

      <AnimatePresence>

        {selectedCert && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setSelectedCert(null)}
          >

            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative bg-background rounded-2xl overflow-hidden shadow-2xl max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >

              {/* CLOSE BUTTON */}

              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60"
                onClick={() => setSelectedCert(null)}
              >
                <X size={20} />
              </button>

              {/* IMAGE */}

              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-auto"
              />

              {/* INFO */}

              <div className="p-6 border-t border-border">

                <h3 className="text-xl font-semibold mb-1">
                  {selectedCert.title}
                </h3>

                <p className="text-muted-foreground mb-3">
                  {selectedCert.issuer} • {selectedCert.year}
                </p>

                {selectedCert.link !== "#" && (

                  <a
                    href={selectedCert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:underline"
                  >
                    Verify Certificate
                    <ExternalLink size={16} />
                  </a>

                )}

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </section>
  );
};