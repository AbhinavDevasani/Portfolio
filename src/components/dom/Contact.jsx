import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';

const Contact = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({});
    const [submitStatus, setSubmitStatus] = useState('idle');

    // ... validation logic same as before ...
    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Req.';
        if (!formData.email.trim()) {
            newErrors.email = 'Req.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid';
        }
        if (!formData.message.trim()) newErrors.message = 'Req.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        setSubmitStatus('submitting');

        try {
            const response = await fetch('https://formspree.io/f/mnjqpqke', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
                setTimeout(() => {
                    setIsOpen(false);
                    setSubmitStatus('idle');
                }, 3000);
            } else {
                console.error('Form submission failed');
                // Optional: set an error state here to show user feedback
                setSubmitStatus('idle');
                alert('Something went wrong. Please try again.');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus('idle');
            alert('Network error. Please try again later.');
        }
    };

    return (
        <>
            <section className="py-32 px-6 relative z-10 text-white bg-transparent flex flex-col items-center justify-center text-center">
                {/* Trigger Section */}
                <h2 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter">
                    LET'S CONNECT
                </h2>
                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-12 leading-relaxed font-light">
                    Have an idea or just want to chat?
                </p>

                <MagneticButton
                    onClick={() => setIsOpen(true)}
                    className="px-12 py-5 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform cursor-pointer tracking-wider"
                >
                    SAY HELLO
                </MagneticButton>

                <div className="flex gap-10 items-center justify-center mt-16 opacity-60">
                    {[
                        { name: 'Github', url: 'https://github.com/AbhinavDevasani' },
                        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/abhinav-devasani/' },
                        { name: 'Email', url: 'mailto:abhinavdevasani@gmail.com' }
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={item.url}
                            target={item.name === 'Email' ? undefined : "_blank"}
                            rel={item.name === 'Email' ? undefined : "noopener noreferrer"}
                            className="text-sm font-mono uppercase tracking-[0.2em] hover:text-white hover:opacity-100 transition-all border-b border-transparent hover:border-white/50 pb-1"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>
            </section>

            {/* Cinematic Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
                            className="fixed inset-0 pointer-events-none flex items-center justify-center z-[101] p-4"
                        >
                            <div className="pointer-events-auto relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/90 shadow-2xl backdrop-blur-xl">

                                {/* Noise Texture Overlay */}
                                <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />

                                {/* Close Button */}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-6 right-6 z-20 p-2 text-white/40 hover:text-white hover:rotate-90 transition-all duration-300"
                                >
                                    <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>

                                <div className="relative z-10 p-8 md:p-12">
                                    <h3 className="text-3xl md:text-4xl font-light text-white mb-2 tracking-tight">
                                        Let's start a <span className="font-bold">Project</span>
                                    </h3>
                                    <p className="text-white/40 text-sm mb-10 font-mono">
                                        Fill out the form below and I'll get back to you.
                                    </p>

                                    {submitStatus === 'success' ? (
                                        <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
                                            <div className="w-20 h-20 rounded-full border border-green-500/30 flex items-center justify-center text-green-400 mb-6 shadow-[0_0_30px_rgba(74,222,128,0.1)]">
                                                <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                            </div>
                                            <h4 className="text-2xl text-white font-medium">Message Sent</h4>
                                            <p className="text-white/40 mt-2">I'll be in touch shortly.</p>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubmit} className="space-y-8">
                                            <div className="grid grid-cols-2 gap-6">
                                                <FloatingInput
                                                    label="Name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    error={errors.name}
                                                />
                                                <FloatingInput
                                                    label="Phone"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                />
                                            </div>
                                            <FloatingInput
                                                label="Email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                type="email"
                                                error={errors.email}
                                            />
                                            <FloatingInput
                                                label="Message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                textarea
                                                error={errors.message}
                                            />

                                            <button
                                                type="submit"
                                                disabled={submitStatus === 'submitting'}
                                                className="w-full bg-white text-black h-14 rounded-xl font-bold tracking-wide hover:bg-gray-200 transition-all flex items-center justify-center group"
                                            >
                                                {submitStatus === 'submitting' ? (
                                                    <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                                                ) : (
                                                    <span className="flex items-center gap-2">
                                                        SEND MESSAGE
                                                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                                    </span>
                                                )}
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

// Helper Component for Aesthetic Inputs
const FloatingInput = ({ label, name, value, onChange, type = "text", textarea = false, error }) => {
    const [focused, setFocused] = useState(false);
    const hasValue = value.length > 0;

    const InputTag = textarea ? 'textarea' : 'input';

    return (
        <div className="relative group">
            <InputTag
                name={name}
                value={value}
                onChange={onChange}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                type={type}
                rows={textarea ? 4 : undefined}
                className={`
                    w-full bg-transparent border-b border-white/10 text-white p-2 outline-none transition-all duration-300
                    ${focused || hasValue ? 'border-white/60' : 'border-white/10'}
                    ${error ? 'border-red-500/50' : ''}
                    ${textarea ? 'resize-none' : ''}
                `}
            />
            <label
                className={`
                    absolute left-2 transition-all duration-300 pointer-events-none text-white/40 font-mono text-sm
                    ${(focused || hasValue) ? '-top-5 text-xs text-white/70' : 'top-2'}
                    ${error ? 'text-red-400' : ''}
                `}
            >
                {error || label} {error ? '!' : ''}
            </label>

            {/* Glow Effect on Focus */}
            <div className={`absolute bottom-0 left-0 h-[1px] bg-white transition-all duration-500 ${focused ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
        </div>
    );
};

export default Contact;
