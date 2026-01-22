import { motion } from 'framer-motion';

const About = ({ id }) => {
    return (
        <section id={id} className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden py-20 px-6">

            {/* Background Decorations */}
            <div className="absolute top-20 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">

                {/* Image / Visual */}
                <motion.div
                    className="relative"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="relative z-10 rounded-2xl overflow-hidden border-2 border-neutral-800 shadow-2xl group">
                        {/* Placeholder for real profile image, utilizing a stylish abstract fallback for now */}
                        <img
                            src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2669&auto=format&fit=crop"
                            alt="Aqsa Farooq"
                            className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        <div className="absolute bottom-6 left-6">
                            <p className="text-yellow-400 font-mono text-sm mb-1">Based in Pakistan</p>
                            <h3 className="text-2xl font-bold">Aqsa Farooq</h3>
                        </div>
                    </div>
                    {/* Decorative Frame */}
                    <div className="absolute -top-4 -left-4 w-full h-full border-2 border-neutral-700/50 rounded-2xl -z-10"></div>
                </motion.div>

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <div className="flex items-center gap-2 mb-4">
                        <span className="h-0.5 w-10 bg-yellow-400"></span>
                        <span className="text-yellow-400 font-mono uppercase tracking-widest text-sm">About Me</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        Crafting digital experiences with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Code & Creativity.</span>
                    </h2>

                    <p className="text-neutral-400 text-lg leading-relaxed mb-6">
                        I am a passionate Software Developer with a strong proficiency in full-stack technologies.
                        My journey bridges the gap between functional engineering and aesthetic design.
                        I specialise in building scalable applications using **ASP.NET Core**, **Flutter**, and **React**, ensuring every pixel serves a purpose.
                    </p>

                    <p className="text-neutral-400 text-lg leading-relaxed mb-8">
                        Whether it's architecting a complex backend with SQL Server or crafting a buttery smooth mobile UI,
                        I thrive on solving real-world problems through elegant code.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <div className="bg-neutral-900 border border-neutral-800 px-6 py-4 rounded-xl">
                            <h4 className="text-3xl font-bold text-white mb-1">3+</h4>
                            <p className="text-xs text-neutral-500 uppercase tracking-wider">Years Exp.</p>
                        </div>
                        <div className="bg-neutral-900 border border-neutral-800 px-6 py-4 rounded-xl">
                            <h4 className="text-3xl font-bold text-white mb-1">9+</h4>
                            <p className="text-xs text-neutral-500 uppercase tracking-wider">Projects</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
