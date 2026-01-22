import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const VideoModal = ({ isOpen, onClose, videoUrl }) => {
    if (!isOpen) return null;

    // Helper to determine if it's an embeddable URL (YouTube/Drive) or direct file
    const isEmbed = videoUrl.includes('drive.google.com') || videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be');

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
            >
                <motion.div
                    className="relative w-full max-w-4xl bg-neutral-900 rounded-2xl overflow-hidden shadow-2xl border border-neutral-800"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()} // Prevent close on modal click
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-neutral-800/80 rounded-full text-white hover:bg-red-500 transition-colors"
                    >
                        <FaTimes size={20} />
                    </button>

                    <div className="aspect-video w-full">
                        {isEmbed ? (
                            <iframe
                                src={videoUrl}
                                className="w-full h-full"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                                title="Project Video"
                            ></iframe>
                        ) : (
                            <video
                                src={videoUrl}
                                controls
                                autoPlay
                                className="w-full h-full"
                            >
                                Your browser does not support the video tag.
                            </video>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default VideoModal;
