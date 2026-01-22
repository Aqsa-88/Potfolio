import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (href) => {
        setMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-neutral-900/80 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className={`max-w-7xl mx-auto px-6 flex justify-between items-center text-white ${!isScrolled ? 'mix-blend-difference' : ''}`}>
                <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="text-2xl font-bold tracking-tighter z-50">AF</a>

                {/* Desktop Nav */}
                <div className="hidden md:flex gap-8 items-center z-50">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => scrollToSection(link.href)}
                            className="text-sm font-medium uppercase tracking-widest hover:text-yellow-400 transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
                        </button>
                    ))}
                </div>

                {/* Socials & Mobile Toggle */}
                <div className="flex items-center gap-4 z-50">
                    <div className="hidden md:flex gap-4">
                        <a href="https://github.com/Aqsa-88" target="_blank" className="hover:text-yellow-400 text-lg transition-transform hover:scale-110"><FaGithub /></a>
                        <a href="https://www.linkedin.com/in/aqsa-farooq" target="_blank" className="hover:text-blue-400 text-lg transition-transform hover:scale-110"><FaLinkedin /></a>
                        <a href="https://wa.me/923138172708" target="_blank" className="hover:text-green-400 text-lg transition-transform hover:scale-110"><FaWhatsapp /></a>
                    </div>

                    <button
                        className="md:hidden text-2xl z-50 relative"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 bg-neutral-900 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => scrollToSection(link.href)}
                                className="text-2xl font-bold uppercase tracking-widest hover:text-yellow-400"
                            >
                                {link.name}
                            </button>
                        ))}
                        <div className="flex gap-6 mt-8">
                            <a href="https://github.com/Aqsa-88" target="_blank" className="text-2xl hover:text-yellow-400"><FaGithub /></a>
                            <a href="www.linkedin.com/in/aqsa-farooq-537b81279" target="_blank" className="text-2xl hover:text-blue-400"><FaLinkedin /></a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
