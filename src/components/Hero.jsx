import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const videos = [
    "https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-blue-columns-98-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-white-lines-2877-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-server-room-with-blue-lights-2089-large.mp4"
];

const Hero = ({ id }) => {
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
        }, 10000); // Change every 10 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            id={id}
            className="col-span-12 md:col-span-8 row-span-2 bg-neutral-900 rounded-3xl p-8 flex flex-col justify-between overflow-hidden relative border border-neutral-800 group hover:border-neutral-700 transition-colors"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            {/* Background Video Layer */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode='wait'>
                    <motion.video
                        key={currentVideoIndex}
                        src={videos[currentVideoIndex]}
                        autoPlay
                        muted
                        loop
                        className="w-full h-full object-cover opacity-40 transition-opacity duration-1000"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.4 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                    />
                </AnimatePresence>
                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/80 to-transparent"></div>
            </div>

            <div className="z-10 relative">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-neutral-300 shadow-sm">Available for work</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-neutral-200 mb-4 drop-shadow-lg">
                    Hi, I'm <span className="text-white">Aqsa Farooq.</span>
                </h1>
                <p className="text-sm md:text-base text-neutral-200 max-w-lg leading-relaxed drop-shadow-md font-medium">
                    Passionate Software Developer with expertise in full-stack and cross-platform development.
                    I build scalable, secure systems using C#, ASP.NET Core, Flutter, and React.
                    I enjoy converting real-world problems into digital solutions.
                </p>
            </div>

            <div className="flex gap-4 z-10 mt-8 relative">
                <a
                    href="https://github.com/Aqsa-88"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-neutral-800/80 backdrop-blur-sm rounded-full text-white hover:bg-neutral-700 hover:scale-110 transition-all border border-neutral-700"
                >
                    <FaGithub size={20} />
                </a>
                <a
                    href="https://www.linkedin.com/in/aqsa-farooq"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-neutral-800/80 backdrop-blur-sm rounded-full text-white hover:bg-blue-600 hover:scale-110 transition-all border border-neutral-700"
                >
                    <FaLinkedin size={20} />
                </a>
                <a
                    href="https://wa.me/923138172708"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-3 bg-neutral-800/80 backdrop-blur-sm rounded-full text-white hover:bg-green-500 hover:scale-110 transition-all border border-neutral-700 flex items-center justify-center"
                >
                    <FaWhatsapp size={20} />

                </a>
            </div>

            {/* Decorative gradient blob - reduced opacity to not conflict with video */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        </motion.div>
    );
};

export default Hero;
