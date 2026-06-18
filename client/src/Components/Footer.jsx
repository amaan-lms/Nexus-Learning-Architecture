import { motion } from "framer-motion";
import { Network, ArrowUpRight } from "lucide-react";

const Footer = () => {
    // Stagger container triggered when footer enters viewport
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.05 },
        },
    };

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 15 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 80, damping: 20 },
        },
    };

    return (
        <footer className="relative bg-[#071B52] text-white font-sans overflow-hidden border-t border-slate-800">
            {/* Structural Geometric Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
            <div className="absolute left-[35%] top-0 w-px h-full bg-white/5 hidden xl:block pointer-events-none" />

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="relative max-w-[1600px] mx-auto px-6 sm:px-10 md:px-16 pt-24 pb-12"
            >
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 pb-16 border-b border-white/10">

                    {/* LEFT PANEL: Core Identity & Purpose Statement */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="lg:col-span-6 flex flex-col justify-between space-y-8 text-left"
                    >
                        <div className="space-y-6">
                            {/* Technical Layout Tag */}
                            <div className="inline-flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-blue-400" />
                                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                                    System Terminal // Node.04
                                </span>
                            </div>

                            {/* Brand Identifier */}
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 border border-white/20 bg-white/5 flex items-center justify-center shrink-0">
                                    <Network size={18} className="text-blue-400" />
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-bold text-lg tracking-tight uppercase">
                                        Nexus Learning Architecture
                                    </h3>
                                    <p className="text-[11px] font-mono tracking-wider text-slate-400 uppercase">
                                        Knowledge. Systems. Performance.
                                    </p>
                                    link</div>
                            </div>

                            {/* Brand Narrative */}
                            <p className="max-w-xl text-slate-400 text-sm font-normal leading-relaxed">
                                We engineer frameworks that help enterprise organizations capture, organize, and capitalize on core institutional knowledge. By stabilizing multi-tiered infrastructure, we align fragmented human proficiency directly with measurable operational outcomes.
                            </p>
                        </div>
                    </motion.div>

                    {/* CENTER PANEL: Solution Navigation Matrix */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="lg:col-span-3 text-left"
                    >
                        <div className="border-t border-white/20 pt-4 mb-6">
                            <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                                Index // Solution Areas
                            </span>
                        </div>

                        <ul className="space-y-3.5 text-sm font-medium text-slate-300">
                            {["Learning Systems", "Knowledge Systems", "Performance Development", "Intelligence & Innovation", "Advisory Services"].map((item, index) => (
                                <li key={index}>
                                    <a href="#" className="hover:text-blue-400 transition-colors duration-200 flex items-center gap-1.5 group">
                                        <span className="text-white/20 group-hover:text-blue-400 transition-colors text-[11px] font-mono">0{index + 1}.</span>
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* RIGHT PANEL: High-Fidelity Activation Action */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="lg:col-span-3 text-left flex flex-col justify-between"
                    >
                        <div>
                            <div className="border-t border-white/20 pt-4 mb-6">
                                <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase">
                                    Pipeline // Initiative
                                </span>
                            </div>
                            <h4 className="text-base font-bold tracking-tight mb-3">
                                Start a Conversation
                            </h4>
                            <p className="text-slate-400 text-xs leading-relaxed mb-6">
                                Isolate your operational execution gaps. Let’s construct the structural architecture required to bridge them.
                            </p>
                        </div>

                        <button className="flex items-center justify-between gap-4 bg-white hover:bg-blue-400 text-[#071B52] hover:text-[#071B52] px-6 py-4 text-xs uppercase tracking-widest font-bold transition-all duration-300 group w-full shadow-lg shadow-black/10">
                            <span>Schedule Briefing</span>
                            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                        </button>
                    </motion.div>

                </div>

                {/* BOTTOM PANEL: Corporate Footprint / Metadata */}
                <motion.div
                    variants={fadeUpVariants}
                    className="mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left font-mono"
                >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-slate-500 text-[11px]">
                        <span>
                            © {new Date().getFullYear()} Nexus Learning Architecture.
                        </span>
                        <span className="hidden sm:inline text-slate-700">|</span>
                        <span className="hover:text-slate-300 transition-colors duration-200 cursor-pointer">
                            All Rights Reserved.
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] tracking-wider text-slate-400 font-bold uppercase">
                        <span className="text-blue-400 animate-pulse">●</span> Turning Knowledge Into Performance.
                    </div>
                </motion.div>
            </motion.div>
        </footer>
    );
};

export default Footer;