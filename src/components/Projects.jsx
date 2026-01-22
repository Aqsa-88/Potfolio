import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaFigma, FaGoogleDrive, FaPlay } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import VideoModal from './VideoModal';

export const projects = [
    {
        title: "Elite Services Hub",
        subtitle: "Final Year Project",
        description: "A multi-service platform connecting customers with providers. Features multi-role auth, booking system, and admin dashboard.",
        tech: ["Flutter", "ASP.NET Core", "SQL Server", "Firebase"],
        color: "from-blue-600/20 to-cyan-500/20",
        link: "https://github.com/Aqsa-88/FYP_Elite_Service_HUB.git",
        backendLink: "https://github.com/Aqsa-88/Elite_Services_Hub.git",
        figma: "https://www.figma.com/design/zz6EB0TM26T6wdGH2jaQ3y/ELITE_SERVICES_HUB?node-id=41-4293&p=f&t=g4KQCU1oMT1PM1ih-0",
        drive: "https://drive.google.com/file/d/1s2zzOJS7LqPHW38oFqosfDPCztdnp82O/view?usp=sharing",
        videos: [
            { name: "App Demo 1", url: "https://drive.google.com/file/d/1M9y8Y7sK1IEBWbaJc6WVjqYriBWewAoR/preview" },
            { name: "App Demo 2", url: "https://drive.google.com/file/d/1WWUW_dwbGJwDhjS8NOEW4Z1aO5w5WMMr/preview" },
            { name: "App Demo 3", url: "https://drive.google.com/file/d/1Xdj4qhHOcV7gTs9kvz2LSa4mmiEET4ZN/preview" }
        ]
    },
    {
        title: "LLM App",
        subtitle: "AI Integration",
        description: "Intelligent application leveraging Large Language Models for advanced natural language processing.",
        tech: ["Python", "AI/ML"],
        color: "from-purple-600/20 to-pink-500/20",
        link: "https://github.com/Aqsa-88/app-llm.git"
    },
    {
        title: "Chat Application",
        subtitle: "Android (Kotlin)",
        description: "Real-time messaging app with one-to-one messaging and secure Firebase backend.",
        tech: ["Kotlin", "Firebase Auth", "Realtime DB"],
        color: "from-green-500/20 to-emerald-500/20",
        link: "https://github.com/Aqsa-88/ChatApplication.git"
    },
    {
        title: "Trip Services",
        subtitle: "Service Platform",
        description: "Comprehensive platform for managing trip-related services and bookings.",
        tech: ["React", "Node.js"], /* Assumed stack, can be adjusted */
        color: "from-orange-500/20 to-red-500/20",
        link: "https://github.com/FrUmar/Trip_services.git"
    },
    {
        title: "Notes Application",
        subtitle: "Android (Kotlin)",
        description: "Efficient task management application for organizing daily activities and notes.",
        tech: ["Kotlin", "Room / SQLite", "Android SDK"],
        color: "from-yellow-500/20 to-orange-500/20",
        link: "https://github.com/Aqsa-88/NotesApplication.git"
    }
];

const Projects = ({ id }) => {
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [activeMenu, setActiveMenu] = useState(null); // "video-index" or "github-index"
    const [showAll, setShowAll] = useState(false);

    // Close menu when clicking outside
    useEffect(() => {
        const handleClickOutside = () => setActiveMenu(null);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const displayedProjects = showAll ? projects : projects.slice(0, 2);

    return (
        <>
            <VideoModal
                isOpen={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                videoUrl={selectedVideo}
            />

            <motion.div
                id={id}
                className="col-span-12 md:col-span-4 row-span-2 bg-neutral-900 rounded-3xl p-6 border border-neutral-800 flex flex-col gap-4 overflow-y-auto custom-scrollbar"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <span>🚀</span> Major Projects
                    </h2>
                    <span className="text-xs text-neutral-500 font-mono">{projects.length} Total</span>
                </div>

                <div className="flex flex-col gap-4">
                    {displayedProjects.map((project, index) => (
                        <div
                            key={index}
                            onClick={() => window.open(project.link, "_blank")}
                            className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} border border-neutral-800 hover:border-neutral-700 hover:scale-[1.02] transition-all cursor-pointer group relative overflow-visible`}
                        >
                            {/* Play Button Overlay (if video exists) */}
                            {project.video && (
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none">
                                    {/* pointer-events-none on wrapper, auto on button to allow clicking ONLY the button, but we want the whole card to link to github normally...
                                        Actually, adding a specific play button icon in the top right is cleaner UI than an overlay for this specific card style.
                                    */}
                                </div>
                            )}

                            <div className="flex justify-between items-start mb-1">
                                <div>
                                    <h3 className="font-bold text-white text-base">{project.title}</h3>
                                    {project.subtitle && <span className="text-xs text-neutral-400 block">{project.subtitle}</span>}
                                </div>
                                <div className="flex gap-2 relative">
                                    {(project.video || project.videos) && (
                                        <>
                                            <div
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    if (project.videos) {
                                                        setActiveMenu(activeMenu === `video-${index}` ? null : `video-${index}`);
                                                    } else {
                                                        setSelectedVideo(project.video);
                                                    }
                                                }}
                                                className="text-neutral-500 hover:text-red-500 transition-colors tooltip z-10 p-1 bg-neutral-900/50 rounded-full cursor-pointer"
                                                title="Watch Video"
                                            >
                                                <FaPlay size={12} />
                                            </div>

                                            {/* Dropdown Menu for Multiple Videos */}
                                            {activeMenu === `video-${index}` && project.videos && (
                                                <div className="absolute top-8 right-0 bg-neutral-800 border border-neutral-700 rounded-xl shadow-xl z-50 w-32 py-1 flex flex-col">
                                                    {project.videos.map((vid, vIndex) => (
                                                        <button
                                                            key={vIndex}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setSelectedVideo(vid.url);
                                                                setActiveMenu(null);
                                                            }}
                                                            className="text-left px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors"
                                                        >
                                                            {vid.name}
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </>
                                    )}
                                    {project.drive && (
                                        <div
                                            onClick={(e) => { e.stopPropagation(); window.open(project.drive, "_blank"); }}
                                            className="text-neutral-500 hover:text-blue-400 transition-colors tooltip z-10"
                                            title="View Demo/Media"
                                        >
                                            <FaGoogleDrive size={14} />
                                        </div>
                                    )}
                                    {project.figma && (
                                        <div
                                            onClick={(e) => { e.stopPropagation(); window.open(project.figma, "_blank"); }}
                                            className="text-neutral-500 hover:text-pink-400 transition-colors tooltip z-10"
                                            title="View Design"
                                        >
                                            <FaFigma size={14} />
                                        </div>
                                    )}

                                    {/* GitHub Link or Menu */}
                                    <div className="relative">
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                if (project.backendLink) {
                                                    setActiveMenu(activeMenu === `github-${index}` ? null : `github-${index}`);
                                                } else {
                                                    window.open(project.link, "_blank");
                                                }
                                            }}
                                            className="text-neutral-500 group-hover:text-white transition-colors tooltip z-10 cursor-pointer"
                                            title="View Code"
                                        >
                                            <FaGithub size={14} />
                                        </div>

                                        {/* Dropdown Menu for GitHub Links */}
                                        {activeMenu === `github-${index}` && project.backendLink && (
                                            <div className="absolute top-8 right-0 bg-neutral-800 border border-neutral-700 rounded-xl shadow-xl z-50 w-32 py-1 flex flex-col">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        window.open(project.link, "_blank");
                                                        setActiveMenu(null);
                                                    }}
                                                    className="text-left px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors"
                                                >
                                                    Frontend Repo
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        window.open(project.backendLink, "_blank");
                                                        setActiveMenu(null);
                                                    }}
                                                    className="text-left px-4 py-2 text-xs text-neutral-300 hover:bg-neutral-700 hover:text-white transition-colors"
                                                >
                                                    Backend Repo
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <p className="text-xs text-neutral-300 mb-3 mt-2 leading-relaxed">{project.description}</p>
                            <div className="flex flex-wrap gap-1.5">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="text-[10px] px-2 py-0.5 bg-neutral-900/60 rounded-full text-neutral-300 border border-neutral-800">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}

                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="w-full py-3 mt-2 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 text-sm font-medium text-neutral-300 hover:text-white transition-all border border-neutral-800 hover:border-neutral-700"
                    >
                        {showAll ? 'Show Less' : `See All Projects (${projects.length - 2} more)`}
                    </button>
                </div>
            </motion.div>
        </>
    );
};

export default Projects;
