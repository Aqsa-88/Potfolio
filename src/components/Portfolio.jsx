import { motion } from 'framer-motion';
import Hero from './Hero';
import Projects, { projects } from './Projects';
import Skills from './Skills';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const Portfolio = () => {
    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-8 flex items-center justify-center overflow-hidden">
            <div className="max-w-7xl w-full mx-auto relative">
                {/* Background Gradients for atmosphere */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

                {/* Bento Grid Layout */}
                <motion.div
                    className="grid grid-cols-12 auto-rows-[minmax(180px,auto)] gap-4 md:gap-6 relative z-10"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >

                    <Hero />

                    <Projects />

                    <Skills />

                    {/* Project Showcase / Contact Section */}
                    <motion.div
                        className="col-span-12 md:col-span-8 lg:col-span-8 bg-neutral-900 rounded-3xl p-6 flex flex-col gap-4 border border-neutral-800 overflow-hidden"
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0 }
                        }}
                    >
                        <div className="flex justify-between items-center px-2 relative z-10">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <span className="animate-bounce">📸</span> Project Gallery
                            </h2>
                            <a href="mailto:aqsa.farooq@example.com" className="text-xs text-neutral-400 hover:text-white transition-colors border-b border-transparent hover:border-white">
                                Get in Touch →
                            </a>
                        </div>

                        {/* Infinite Marquee Container */}
                        <div className="relative flex overflow-hidden mask-linear-gradient">
                            {/* Gradient Masks for smooth fade out at edges */}
                            <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-neutral-900 to-transparent z-10"></div>
                            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-neutral-900 to-transparent z-10"></div>

                            <motion.div
                                className="flex gap-4 py-2"
                                animate={{ x: ["0%", "-50%"] }} // Scroll half way because we duplicate content x2
                                transition={{
                                    repeat: Infinity,
                                    ease: "linear",
                                    duration: 30
                                }}
                                style={{ width: "max-content" }} // Ensure it takes full width of children
                            >
                                {/* Quadruple the projects for smoother looping on wide screens */}
                                {[...projects, ...projects, ...projects, ...projects].map((project, index) => (
                                    <motion.div
                                        key={index}
                                        className={`min-w-[200px] h-32 rounded-xl bg-gradient-to-br ${project.color} p-4 flex flex-col justify-between shrink-0 border border-neutral-800/50 cursor-pointer shadow-lg`}
                                        whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => window.open(project.link, "_blank")}
                                    >
                                        <h3 className="font-bold text-white text-sm line-clamp-2 drop-shadow-md">{project.title}</h3>
                                        <div className="flex gap-1">
                                            {project.tech.slice(0, 3).map((t, i) => (
                                                <div key={i} className="w-2 h-2 rounded-full bg-white/40 shadow-sm" title={t}></div>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </motion.div>

                </motion.div>

                <footer className="mt-12 text-center text-neutral-600 text-sm">
                    <p>© 2025 Aqsa Farooq. Built with Flutter, React, Kotlin, Dart, C#, Firebase, SQL Server, Angular & ASP.NET Core.</p>
                </footer>
            </div>
        </div>
    );
};

export default Portfolio;
