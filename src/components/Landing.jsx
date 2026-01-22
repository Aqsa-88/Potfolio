import { motion } from 'framer-motion';
import Background3D from './Background3D';

const Landing = ({ id }) => {

    const scrollToPortfolio = () => {
        const element = document.getElementById('projects');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div id={id} className="h-screen w-full relative overflow-hidden flex flex-col bg-neutral-900 text-white">

            <Background3D />

            <div className="flex flex-1 relative z-10 pointer-events-none">
                {/* Left Side: Designer */}
                <div className="w-1/2 bg-neutral-100/80 backdrop-blur-sm flex flex-col justify-center items-end pr-10 md:pr-20 relative group overflow-hidden text-neutral-900 pointer-events-auto">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat"></div>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="text-right z-10"
                    >
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-4 font-sans">
                            designer
                        </h1>
                        <p className="text-neutral-600 max-w-xs ml-auto font-medium text-sm md:text-base leading-relaxed">
                            Product designer specialising in UI design and design systems.
                        </p>
                        <div className="mt-6 h-1 w-24 bg-yellow-400 ml-auto rounded-full"></div>
                    </motion.div>
                </div>

                {/* Right Side: Coder */}
                <div className="w-1/2 bg-neutral-900/80 backdrop-blur-sm flex flex-col justify-center items-start pl-10 md:pl-20 relative overflow-hidden pointer-events-auto">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                    {/* Animated Code Background */}
                    <div className="absolute inset-0 opacity-10 font-mono text-xs text-green-500 overflow-hidden pointer-events-none p-4 select-none">
                        {Array(20).fill("const future = await build(dreams);").map((line, i) => (
                            <div key={i} className="mb-2 whitespace-nowrap opacity-50">{`0${i}  ${line} // code`}</div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="text-left z-10 relative"
                    >
                        <h1 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-4 font-mono">
                            &lt;coder&gt;
                        </h1>
                        <p className="text-neutral-400 max-w-xs font-mono text-sm md:text-base leading-relaxed">
                            Front end developer who writes clean, elegant and efficient code.
                        </p>
                        <div className="mt-6 h-1 w-24 bg-blue-500 rounded-full"></div>
                    </motion.div>
                </div>

                {/* Center Image / Splitter */}
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-64 h-80 md:w-96 md:h-[500px]"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <div className="relative w-full h-full shadow-2xl rounded-lg overflow-hidden border-4 border-white/10 backdrop-blur-sm group">
                        <img
                            src="/profile.png"
                            alt="Profile"
                            className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                        />

                        {/* Simulated split line */}
                        <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20"></div>

                        {/* Overlay Text */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/40 cursor-pointer" onClick={scrollToPortfolio}>
                            <span className="text-white border px-6 py-2 rounded-full uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors">
                                View Projects
                            </span>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neutral-500 animate-bounce cursor-pointer flex flex-col items-center gap-2 z-30"
                onClick={() => {
                    const element = document.getElementById('about');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <span className="text-xs uppercase tracking-widest font-mono p-1 bg-black/50 text-white rounded px-2">Scroll Down</span>
            </motion.div>

        </div>
    );
};

export default Landing;
