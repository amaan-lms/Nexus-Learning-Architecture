import { useState, useEffect } from "react";
import {
    Building2,
    Network,
    Layers3,
    Target,
    ArrowUpRight,
    Workflow
} from "lucide-react";

const slides = [
    {
        icon: <Network size={22} className="stroke-[1.5]" />,
        title: "Nexus System",
        tagline: "System Interconnection",
        description: "Where talent, legacy data, and live workflows converge. True enterprise efficiency isn't built on static content—it thrives on connected infrastructure.",
        img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
    },
    {
        icon: <Layers3 size={22} className="stroke-[1.5]" />,
        title: "Architecture",
        tagline: "Intentional Design",
        description: "Moving away from isolated deliverable band-aids. We build multi-layered frameworks engineered specifically to support long-term complex operations.",
        img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    {
        icon: <Target size={22} className="stroke-[1.5]" />,
        title: "Execution",
        tagline: "Measurable Performance",
        description: "Transforming high-performer methodologies into concrete structural playbooks that permanently eliminate internal operational blindspots.",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    }
];

const About = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    // Optional: Auto-plays slider every 6 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="about" className="relative py-24 md:py-24 bg-slate-50 overflow-hidden font-sans text-slate-900">
            {/* Ambient Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

                {/* Header Section */}
                <div className="max-w-3xl mb-16 md:mb-20">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-6 h-px bg-teal-600" />
                        <span className="text-xs font-bold uppercase tracking-widest text-teal-600">Corporate Ecosystem</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#071B52] leading-tight">
                        We design systems that turn <br />
                        <span className="font-black text-[#123A9E]">Knowledge Into Performance.</span>
                    </h2>
                </div>

                {/* Main Interactive Grid */}
                <div className="grid lg:grid-cols-12 gap-8 items-stretch">

                    {/* Left: Condensed Core Philosophy */}
                    <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-10 bg-white border border-slate-200/80 shadow-sm">
                        <div className="space-y-8">
                            <div className="flex items-center justify-between">
                                <div className="p-3 bg-blue-50 text-[#123A9E] ">
                                    <Building2 size={22} className="stroke-[1.5]" />
                                </div>
                                <span className="text-xs font-mono font-bold text-slate-300">// PHILOSOPHY</span>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-[#071B52]">The Structural Problem</h3>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Traditional corporate training reacts to problems one isolated quarter at a time. This band-aid method fractures over time—causing duplicate content, conflicting processes, and zero operational alignment.
                                </p>
                                <p className="text-sm font-medium text-slate-800 leading-relaxed pt-2">
                                    We treat internal intelligence like actual architecture: engineered intentionally, where every component anchors directly to your business goals.
                                </p>
                            </div>
                        </div>

                        <div className="pt-8 mt-8 border-t border-slate-100 flex items-center gap-3 text-slate-500">
                            <Workflow size={16} className="text-teal-600" />
                            <span className="text-xs font-medium">Unifying strategy, learning curation, and active workflows.</span>
                        </div>
                    </div>

                    {/* Right: The Interactive System Slider */}
                    <div className="lg:col-span-7 bg-[#071B52] text-white  overflow-hidden shadow-xl flex flex-col justify-between">

                        {/* Dynamic Slider Content Panel */}
                        <div className="p-8 sm:p-10 grid md:grid-cols-12 gap-8 items-center flex-grow">
                            <div className="md:col-span-7 space-y-4">
                                <span className="text-[10px] uppercase tracking-widest font-bold text-teal-400 font-mono">
                                    {slides[activeSlide].tagline}
                                </span>
                                <h3 className="text-2xl font-bold tracking-tight text-white">
                                    {slides[activeSlide].title}
                                </h3>
                                <p className="text-sm text-slate-300 font-light leading-relaxed min-h-[80px]">
                                    {slides[activeSlide].description}
                                </p>
                            </div>

                            {/* Rich Visual Container */}
                            <div className="md:col-span-5 h-48 md:h-full min-h-[180px] relative  overflow-hidden group">
                                <img
                                    src={slides[activeSlide].img}
                                    alt={slides[activeSlide].title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#071B52]/50 to-transparent" />
                            </div>
                        </div>

                        {/* Interactive Navigation Controller */}
                        <div className="bg-[#0b2466] p-4 sm:px-8 border-t border-white/10 grid grid-cols-3 gap-2">
                            {slides.map((slide, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveSlide(index)}
                                    className={`flex items-center gap-3 p-3  transition-all text-left group ${activeSlide === index
                                        ? "bg-white text-[#071B52] shadow-md"
                                        : "text-slate-400 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    <div className={`p-1.5 rounded-lg shrink-0 ${activeSlide === index ? "bg-blue-50 text-[#123A9E]" : "bg-white/5 text-slate-400 group-hover:text-white"
                                        }`}>
                                        {slide.icon}
                                    </div>
                                    <div className="hidden sm:block overflow-hidden">
                                        <p className="text-xs font-bold tracking-tight truncate">{slide.title}</p>
                                    </div>
                                </button>
                            ))}
                        </div>

                    </div>
                </div>

                {/* Bottom Call to Action strip */}
                <div className="mt-12 p-6 bg-white border border-slate-200/60  flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                    <p className="text-xs sm:text-sm text-slate-600 text-center sm:text-left">
                        Ready to replace isolated deliverables with an engineered, connected operational system?
                    </p>
                    <a
                        href="#framework"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#071B52] hover:bg-[#123A9E] text-white text-xs uppercase tracking-wider font-bold transition-all  shrink-0 group/btn"
                    >
                        Explore Framework
                        <ArrowUpRight size={14} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                </div>

            </div>
        </section>
    );
};

export default About;