import { motion } from 'framer-motion';
import { FaReact, FaDocker, FaFigma, FaAngular, FaHtml5, FaCss3Alt, FaGitAlt, FaDatabase, FaCode } from 'react-icons/fa';
import { SiFlutter, SiDart, SiFirebase, SiDotnet, SiKotlin, SiPostman } from 'react-icons/si';

const skillCategories = [
    {
        title: "Languages",
        skills: [
            { icon: FaCode, name: "C#", color: "text-purple-500" },
            { icon: SiDart, name: "Dart", color: "text-blue-500" },
            { icon: SiKotlin, name: "Kotlin", color: "text-purple-400" },
            { icon: FaHtml5, name: "HTML5", color: "text-orange-500" },
            { icon: FaCss3Alt, name: "CSS3", color: "text-blue-400" },
            { icon: FaDatabase, name: "SQL", color: "text-red-500" },
        ]
    },
    {
        title: "Frameworks & Tech",
        skills: [
            { icon: SiDotnet, name: "ASP.NET Core", color: "text-purple-600" },
            { icon: SiFlutter, name: "Flutter", color: "text-cyan-400" },
            { icon: FaReact, name: "React", color: "text-cyan-300" },
            { icon: FaAngular, name: "Angular", color: "text-red-500" },
            { icon: SiFirebase, name: "Firebase", color: "text-yellow-500" },
        ]
    },
    {
        title: "Tools & Platforms",
        skills: [
            { icon: FaGitAlt, name: "Git", color: "text-orange-600" },
            { icon: FaDocker, name: "Docker", color: "text-blue-500" },
            { icon: SiPostman, name: "Postman", color: "text-orange-400" },
            { icon: FaFigma, name: "Figma", color: "text-pink-400" },
        ]
    }
];

const Skills = ({ id }) => {
    return (
        <motion.div
            id={id}
            className="col-span-12 md:col-span-12 lg:col-span-4 row-span-2 bg-neutral-900 rounded-3xl p-6 border border-neutral-800 overflow-y-auto custom-scrollbar"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
        >
            <h2 className="text-xl font-bold text-white mb-4">Technical Skills</h2>

            <div className="flex flex-col gap-6">
                {skillCategories.map((category, idx) => (
                    <div key={idx}>
                        <h3 className="text-sm font-semibold text-neutral-400 mb-3 uppercase tracking-wider">{category.title}</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {category.skills.map((Skill, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center justify-center p-2 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 transition-colors group"
                                >
                                    <Skill.icon className={`text-xl mb-1 ${Skill.color} group-hover:scale-110 transition-transform`} />
                                    <span className="text-[10px] text-neutral-400 text-center leading-tight">{Skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default Skills;
