import { useState } from "react";
import {
    GraduationCap,
    Database,
    UsersRound,
    Sparkles,
    BriefcaseBusiness,
    ArrowUpRight,
    Check
} from "lucide-react";

const SolutionAreas = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const solutions = [
        {
            title: "Learning Systems",
            tagline: "Scalable structures for institutional learning.",
            icon: GraduationCap,
            description: "Built-to-scale infrastructure that grows with your team. We replace repetitive, reactive course builds with standardized onboarding tracks, audit-ready compliance pathways, and clean LMS governance frameworks.",
            image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
            capabilities: [
                "Onboarding track standardization",
                "Compliance systems & audit-readiness",
                "LMS implementation & governance",
                "Curriculum pathway architecture"
            ]
        },
        {
            title: "Knowledge Systems",
            tagline: "Securing operational data before it leaves.",
            icon: Database,
            description: "Extracting critical institutional workflows out of isolated silos. We document expert-level knowledge, design high-utility SOP bases, and map tactical playbooks to secure cross-team operational consistency.",
            image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80",
            capabilities: [
                "Expertise extraction & capture",
                "SOP development & centralization",
                "Knowledge base information design",
                "Succession risk management"
            ]
        },
        {
            title: "Performance Development",
            tagline: "Turning knowledge bases into behavior change.",
            icon: UsersRound,
            description: "Information is static without execution. We construct localized team capability models, run targeted management design programs, and design immediate, in-workflow performance support aids.",
            image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
            capabilities: [
                "Workforce capability coaching",
                "Management & leadership tracks",
                "In-workflow performance aids",
                "Impact tracking & metric analytics"
            ]
        },
        {
            title: "Intelligence & Innovation",
            tagline: "Making structural systems smarter.",
            icon: Sparkles,
            description: "We orchestrate AI-assisted discovery layers right inside your data network. Implement semantic search interfaces, automate asset generation pipelines, and deploy adaptive delivery frameworks.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
            capabilities: [
                "AI-driven semantic retrieval",
                "Automated content asset creation",
                "Tech stack gap optimization",
                "Emerging tech roadmap designs"
            ]
        },
        {
            title: "Advisory Services",
            tagline: "Aligning human systems with macro objectives.",
            icon: BriefcaseBusiness,
            description: "High-level guidance mapping out deep system optimizations. We perform structural maturity reviews, execute operations integrity reviews, and lay out clean strategic change blueprints.",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
            capabilities: [
                "Strategy framework blueprints",
                "Corporate maturity benchmarking",
                "Structural consistency reviews",
                "Executive transition roadmaps"
            ]
        }
    ];

    const ActiveIcon = solutions[activeIndex].icon;

    return (
        <section id="solutions" className="relative py-20 bg-white font-sans text-slate-900 overflow-hidden">
            {/* Ambient Graphic Accent */}
            <div className="absolute right-0 bottom-0 w-[700px] h-[500px] bg-slate-200 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}
                <div className="max-w-3xl mb-16">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-6 h-px bg-teal-600" />
                        <span className="text-xs font-bold uppercase tracking-widest text-teal-600">Solution Areas</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#071B52] leading-tight">
                        Connected systems for <br />
                        <span className="font-black text-[#123A9E]">Learning, Knowledge, & Performance.</span>
                    </h2>
                </div>

                {/* Flipped Layout Grid */}
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">

                    {/* Left: Dynamic Showcase Matrix (7 cols) */}
                    <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60  p-6 sm:p-10 flex flex-col justify-between shadow-sm order-2 lg:order-1">

                        {/* Core Info & Graphic Container */}
                        <div className="space-y-8">
                            <div className="flex flex-col sm:flex-row gap-6 items-start justify-between">
                                <div className="space-y-3 max-w-md">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2.5 bg-[#071B52] text-teal-400 ">
                                            <ActiveIcon size={20} className="stroke-[1.5]" />
                                        </div>
                                        <h3 className="text-xl font-bold text-[#071B52] tracking-tight">
                                            {solutions[activeIndex].title}
                                        </h3>
                                    </div>
                                    <p className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
                                        {solutions[activeIndex].tagline}
                                    </p>
                                    <p className="text-sm text-slate-600 leading-relaxed font-light">
                                        {solutions[activeIndex].description}
                                    </p>
                                </div>

                                {/* Crisp Image Presentation */}
                                <div className="w-full sm:w-44 h-40  overflow-hidden relative border border-slate-200 shrink-0">
                                    <img
                                        src={solutions[activeIndex].image}
                                        alt={solutions[activeIndex].title}
                                        className="w-full h-full object-cover transition-transform duration-500 scale-102"
                                    />
                                    <div className="absolute inset-0 bg-[#071B52]/5 mix-blend-multiply" />
                                </div>
                            </div>

                            {/* Target Focus Capability Grid */}
                            <div className="pt-6 border-t border-slate-200/60">
                                <h4 className="text-[10px] uppercase tracking-widest font-bold text-[#071B52] mb-4">
                                    Target Focus Areas
                                </h4>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {solutions[activeIndex].capabilities.map((cap, i) => (
                                        <div key={i} className="flex items-center gap-2.5 text-slate-600">
                                            <div className="flex items-center justify-center w-4 h-4 rounded bg-teal-50 border border-teal-200 text-teal-600 shrink-0">
                                                <Check size={10} className="stroke-[3]" />
                                            </div>
                                            <span className="text-xs font-medium tracking-tight truncate">
                                                {cap}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Bottom CTA Action Trigger */}
                        <div className="mt-8 pt-4 border-t border-slate-200/40 flex justify-end">
                            <button className="inline-flex items-center gap-2 text-xs font-bold text-[#071B52] hover:text-[#123A9E] group/btn transition-colors tracking-wide">
                                Explore Capabilities
                                <ArrowUpRight size={14} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                            </button>
                        </div>
                    </div>

                    {/* Right: Tab Control Switcher (5 cols) */}
                    <div className="lg:col-span-5 flex flex-col gap-2.5 justify-center order-1 lg:order-2">
                        {solutions.map((item, index) => {
                            const Icon = item.icon;
                            const isActive = index === activeIndex;

                            return (
                                <button
                                    key={index}
                                    onClick={() => setActiveIndex(index)}
                                    className={`w-full text-left flex items-center justify-between p-5  border transition-all duration-300 group ${isActive
                                        ? "bg-[#071B52] border-[#071B52] text-white shadow-md shadow-blue-950/10"
                                        : "bg-slate-50/50 border-slate-200/60 text-slate-700 hover:border-slate-300 hover:bg-slate-100/70"
                                        }`}
                                >
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className={`p-2.5  shrink-0 transition-colors ${isActive
                                            ? "bg-white/10 text-teal-400"
                                            : "bg-white text-[#071B52] border border-slate-200"
                                            }`}>
                                            <Icon size={18} className="stroke-[1.5]" />
                                        </div>
                                        <div className="min-w-0">
                                            <span className="text-[10px] font-mono block tracking-wider text-slate-400">
                                                0{index + 1}.
                                            </span>
                                            <h3 className="font-bold tracking-tight text-sm sm:text-base truncate">
                                                {item.title}
                                            </h3>
                                        </div>
                                    </div>

                                    <ArrowUpRight
                                        size={16}
                                        className={`shrink-0 transition-all ml-2 ${isActive
                                            ? "text-teal-400 translate-x-0 opacity-100"
                                            : "text-slate-400 -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                                            }`}
                                    />
                                </button>
                            );
                        })}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default SolutionAreas;