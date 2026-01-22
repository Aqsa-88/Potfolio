import { motion } from 'framer-motion';
import { MobileMockup, DesktopMockup } from './DeviceFrames';

const ProjectShowcase = ({ id }) => {
    return (
        <section id={id} className="min-h-screen py-20 bg-neutral-900 text-white relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Mobile Apps</h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        A closer look at the user interfaces designed and developed for mobile platforms.
                    </p>
                </motion.div>

                {/* Mobile Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-8 justify-items-center mb-32">
                    {/* First 5 Screens */}
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <MobileMockup src="/showcase/screen1.png" alt="My Listing" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <MobileMockup src="/showcase/screen2.png" alt="Add Services" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <MobileMockup src="/showcase/screen3.png" alt="Dashboard" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <MobileMockup src="/showcase/screen4.png" alt="Booking Details" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
                        <MobileMockup src="/showcase/screen5.png" alt="Activation Service" />
                    </motion.div>

                    {/* New 4 Screens */}
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                        <MobileMockup src="/showcase/screen6.png" alt="App Screen 6" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <MobileMockup src="/showcase/screen7.png" alt="App Screen 7" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                        <MobileMockup src="/showcase/screen8.png" alt="App Screen 8" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                        <MobileMockup src="/showcase/screen9.png" alt="App Screen 9" />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">System Dashboard</h2>
                    <p className="text-neutral-400 max-w-2xl mx-auto">
                        Admin dashboard view for managing services and bookings.
                    </p>
                </motion.div>

                {/* Desktop/Web placeholder - still using img5 as fallback or placeholder until user uploads a desktop wide image in a future request */}
                <div className="flex flex-col gap-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        <DesktopMockup src="/showcase/img5.png" alt="Dashboard View" />
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default ProjectShowcase;
