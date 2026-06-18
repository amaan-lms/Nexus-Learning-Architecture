import { motion } from "framer-motion";
import { ArrowRight, Layers, Network, Target } from "lucide-react";

const Hero = () => {
    // Advanced orchestration variants for staggered cinematic entries
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 },
        },
    };

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 20 }, // Slightly reduced y distance for cleaner mobile entry
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 70, damping: 18 },
        },
    };

    const imageWrapperVariants = {
        hidden: { opacity: 0, scale: 0.98, x: 0 }, // Changed mobile x axis offset to 0 to prevent sideways layout clipping
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        // Changed overflow-hidden to overflow-x-hidden so bottom elements don't get trapped if view exceeds screen height
        <section className="min-h-screen bg-slate-50/50 flex flex-col justify-between font-sans selection:bg-blue-100 overflow-x-hidden text-slate-900 relative pt-20 md:pt-28 lg:pt-24">

            {/* Top Minimal Structural Grid Lines */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
            <div className="absolute left-[35%] top-0 w-px h-full bg-slate-100 hidden xl:block pointer-events-none" />

            {/* MAIN CORE HERO BODY */}
            {/* Tweaked padding values (pt-6 pb-12 lg:py-0) and reduced gap arrays for tighter mobile relationships */}
            <div className="max-w-[1600px] w-full mx-auto grid lg:grid-cols-12 flex-grow items-center px-5 sm:px-10 md:px-16 pt-6 pb-12 lg:py-0 gap-10 lg:gap-8 relative z-10">

                {/* LEFT FLANK: Text Canvas */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center text-left"
                >
                    <motion.h1
                        variants={fadeUpVariants}
                        className="text-4xl sm:text-5xl xl:text-6xl font-extralight tracking-tight text-[#071B52] leading-[1.15] lg:leading-[1.08]"
                    >
                        Architecting <br />
                        The Corporate <br />
                        <span className="font-black text-[#123A9E] tracking-tighter relative inline-block">
                            Nexus.
                            <span className="absolute bottom-1 left-0 w-full h-[4px] bg-blue-100 -z-10" />
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUpVariants}
                        className="mt-6 lg:mt-8 text-slate-600 text-sm sm:text-base font-normal leading-relaxed max-w-md"
                    >
                        Intelligent learning frameworks engineered to link enterprise knowledge, human capital, and corporate strategy into adaptive, hyper-scalable node ecosystems.
                    </motion.p>

                    {/* Adjusted button structures for clean stacking on ultra-small screens */}
                    <motion.div
                        variants={fadeUpVariants}
                        className="mt-8 lg:mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                    >
                        <button className="flex items-center justify-center gap-3 bg-[#071B52] hover:bg-[#123A9E] text-white px-8 py-4 text-xs uppercase tracking-widest font-bold transition-all shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 group w-full sm:w-auto">
                            Initiate Strategy
                            <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                        </button>

                        <button className="bg-white hover:bg-slate-50 text-[#071B52] border border-slate-200 px-8 py-4 text-xs uppercase tracking-widest font-bold transition-all hover:border-slate-300 w-full sm:w-auto">
                            Explore Ecosystems
                        </button>
                    </motion.div>
                </motion.div>

                {/* RIGHT FLANK: Fluid Overlapping Media Canvas */}
                {/* Fixed min-height configuration on mobile from 400px down to an adaptive aspect ratio ecosystem */}
                <div className="lg:col-span-6 xl:col-span-7 relative flex items-center justify-center w-full h-full min-h-[250px] sm:min-h-[350px] lg:min-h-[550px]">

                    {/* Architectural Mesh Background Accent */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a0a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a0a_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

                    <motion.div
                        variants={imageWrapperVariants}
                        initial="hidden"
                        animate="visible"
                        className="relative w-full max-w-2xl aspect-[16/10] sm:aspect-[4/3]  overflow-hidden shadow-2xl border border-slate-200/60 bg-slate-900 group"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80"
                            alt="Intelligent Global Network Architecture"
                            className="w-full h-full object-cover opacity-40 scale-105 group-hover:scale-100 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#071B52]/90 via-[#071B52]/20 to-transparent" />

                        {/* Immersive overlay context statement */}
                        <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 z-10 hidden sm:block">
                            <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400 block mb-1">Global Node Infrastructure</span>
                            <p className="text-white/80 text-xs max-w-md font-light leading-relaxed">
                                Enterprise semantic infrastructure engines connecting matrixed workflows dynamically to global corporate asset vectors.
                            </p>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* BOTTOM SEGMENTED METRIC CANVAS */}
            <div className="border-t border-slate-200/80 bg-white w-full relative z-20">
                <div className="max-w-[1600px] mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">

                    {/* SEGMENT 1 */}
                    {/* Balanced mobile/desktop padding distributions (p-6 sm:p-10 lg:p-12) */}
                    <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between items-start group hover:bg-slate-50/60 transition-colors">
                        <div className="w-full">
                            <div className="flex items-center justify-between mb-4 sm:mb-6">
                                <div className="flex items-center gap-3 text-[#071B52]">
                                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#123A9E]">
                                        <Network size={16} />
                                    </div>
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Knowledge Matrix</h3>
                                </div>
                            </div>
                            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed max-w-sm">
                                Structured data pipelines crafted to convert implicit tactical employee expertise into persistent explicit enterprise intelligence assets.
                            </p>
                        </div>
                    </div>

                    {/* SEGMENT 2 */}
                    <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between items-start group hover:bg-slate-50/60 transition-colors">
                        <div className="w-full">
                            <div className="flex items-center justify-between mb-4 sm:mb-6">
                                <div className="flex items-center gap-3 text-[#071B52]">
                                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#123A9E]">
                                        <Layers size={16} />
                                    </div>
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Adaptive Engine</h3>
                                </div>
                            </div>
                            {/* Ensured tag list stays tight and legible when broken down */}
                            <div className="flex flex-wrap gap-x-4 gap-y-2 max-w-sm">
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" /> Semantic Substructures
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" /> Context Architecture
                                </div>
                                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" /> Multi-Tenant Scale
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SEGMENT 3 */}
                    <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between items-start group hover:bg-slate-50/60 transition-colors">
                        <div className="w-full">
                            <div className="flex items-center justify-between mb-4 sm:mb-6">
                                <div className="flex items-center gap-3 text-[#071B52]">
                                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#123A9E]">
                                        <Target size={16} />
                                    </div>
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Strategic Yield</h3>
                                </div>
                            </div>
                            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed max-w-sm mb-4 sm:mb-6">
                                Precise quantifiable metrics explicitly mapping collective tactical proficiencies to enterprise ecosystem valuation markers.
                            </p>
                            <a
                                href="#explore"
                                className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#123A9E] hover:text-[#071B52] transition-colors group/link"
                            >
                                Analysis Suite
                                <ArrowRight size={12} className="group-hover/link:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
};

export default Hero;