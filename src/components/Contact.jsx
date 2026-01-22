import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = ({ id }) => {
    const form = useRef();
    const [isSending, setIsSending] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSending(true);

        // REPLACE THESE WITH YOUR ACTUAL EMAILJS SERVICE ID, TEMPLATE ID, AND PUBLIC KEY
        const SERVICE_ID = 'service_pnrdklr';
        const TEMPLATE_ID = 'template_94m45jn';
        const PUBLIC_KEY = 'Fn-5TtIfCykUA-aJM';

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text);
                alert("Message Sent Successfully!");
                setIsSending(false);
                e.target.reset();
            }, (error) => {
                console.log(error);
                alert("FAILED... " + error.text);
                setIsSending(false);
            });
    };

    return (
        <section id={id} className="min-h-screen flex items-center justify-center bg-black text-white relative overflow-hidden py-20 px-6">
            {/* Background Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neutral-900/50 rounded-full blur-[120px] pointer-events-none"></div>

            <div className="max-w-5xl w-full relative z-10">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
                    <p className="text-neutral-400 max-w-xl mx-auto">
                        Have a project in mind or just want to say hi? Feel free to reach out.
                        I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        className="space-y-8"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neutral-900 rounded-lg text-yellow-400 text-xl">
                                <FaEnvelope />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-1">Email</h4>
                                <a href="mailto:aqsaf727@gmail.com" className="text-neutral-400 hover:text-white transition-colors">aqsaf727@gmail.com</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neutral-900 rounded-lg text-blue-400 text-xl">
                                <FaPhone />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-1">Phone</h4>
                                <a href="tel:+923138172708" className="text-neutral-400 hover:text-white transition-colors">+92 313 8172708</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-neutral-900 rounded-lg text-red-400 text-xl">
                                <FaMapMarkerAlt />
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold mb-1">Location</h4>
                                <p className="text-neutral-400">Pakistan</p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-neutral-800">
                            <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500 mb-4">Follow Me</h4>
                            <div className="flex gap-4">
                                <a href="https://github.com/Aqsa-88" target="_blank" className="p-3 bg-neutral-900 rounded-full hover:bg-white hover:text-black transition-all"><FaGithub size={20} /></a>
                                <a href="https://www.linkedin.com/in/aqsa-farooq" target="_blank" className="p-3 bg-neutral-900 rounded-full hover:bg-[#0077b5] hover:text-white transition-all"><FaLinkedin size={20} /></a>
                                <a href="https://wa.me/923138172708" target="_blank" className="p-3 bg-neutral-900 rounded-full hover:bg-[#25D366] hover:text-white transition-all"><FaWhatsapp size={20} /></a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        ref={form}
                        className="bg-neutral-900/50 p-8 rounded-3xl border border-neutral-800 backdrop-blur-sm"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        onSubmit={sendEmail}
                    >
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-400 mb-2">Name</label>
                                <input name="user_name" type="text" required className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-400 mb-2">Email</label>
                                <input name="user_email" type="email" required className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-400 mb-2">Message</label>
                                <textarea name="message" required rows={4} className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors" placeholder="Tell me about your project..."></textarea>
                            </div>
                            <button disabled={isSending} className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                                {isSending ? 'Sending...' : 'Send Message'}
                                <FaPaperPlane size={14} />
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
