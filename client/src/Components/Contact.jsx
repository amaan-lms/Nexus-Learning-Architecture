import { useState } from "react";
import {
    ArrowRight,
    Sliders,
    Layers,
    ShieldAlert,
    Check
} from "lucide-react";

const Contact = () => {
    const [selectedFocus, setSelectedFocus] = useState(0);

    const focusOptions = [
        {
            id: "01",
            title: "Learning & System Architecture",
            metric: "Onboarding Bottlenecks",
            description: "Standardizing pathways, auditing compliance frameworks, and stabilizing LMS governance structures to prevent training attrition."
        },
        {
            id: "02",
            title: "Knowledge Management Engines",
            metric: "Siloed Expert Risk",
            description: "Extracting critical operational workflows, documenting multi-tiered SOPs, and constructing high-yield strategic playbooks."
        },
        {
            id: "03",
            title: "Performance & Behavior Mapping",
            metric: "Execution Gaps",
            description: "Translating static enterprise databases into clean, measurable, real-time localized target trackers for cross-functional squads."
        }
    ];

    return (
        <section id="contact" className="relative py-20 md:py-32 bg-white font-sans text-slate-900 border-t border-slate-100">
            {/* Pure Minimal Grid System Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a04_1px,transparent_1px)] bg-[size:10%_100%] pointer-events-none hidden md:block" />

            <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-20 items-stretch">

                    {/* LEFT PANEL: High-Identity Brand Canvas */}
                    <div className="lg:col-span-5 flex flex-col justify-between py-1">
                        <div className="space-y-6 md:space-y-8">
                            <div className="inline-flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-[#123A9E]" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-[#123A9E]">
                                    Systems Interface // 2026
                                </span>
                            </div>

                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extralight tracking-tight text-[#071B52] leading-[1.1]">
                                Engineering <br />
                                <span className="font-black text-[#123A9E]">The Intelligent</span> <br />
                                Enterprise.
                            </h2>

                            <p className="text-sm text-slate-500 font-normal leading-relaxed max-w-md">
                                Secure fragmented operations, isolate structural workflow bottlenecks, and map human proficiency indexes directly into your core data architecture layers.
                            </p>
                        </div>

                        {/* Interactive Primary Trigger */}
                        <div className="mt-12 lg:mt-0 pt-8 border-t border-slate-100 space-y-4">
                            <button className="relative w-full sm:w-auto inline-flex items-center justify-between sm:justify-start gap-8 bg-[#071B52] hover:bg-[#123A9E] text-white px-8 py-5 text-xs uppercase tracking-widest font-bold transition-all group duration-300">
                                <span>Schedule Strategic Briefing</span>
                                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-2" />
                            </button>
                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                                <span className="text-[#123A9E]">●</span> Free 30-Minute Architecture Review Matrix Included.
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL: High-Fidelity Editorial Selection Matrix */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <div className="border-t-2 border-slate-900 pt-6 mb-6">
                            <div className="flex items-center justify-between text-[#071B52] mb-2">
                                <div className="flex items-center gap-2">
                                    <Sliders size={14} className="text-[#123A9E]" />
                                    <h3 className="text-xs font-bold uppercase tracking-widest">Configuration Engine</h3>
                                </div>
                                <span className="text-[10px] font-bold tracking-wider text-slate-300">STEP 01 // SELECT FRICTION POINT</span>
                            </div>
                        </div>

                        {/* Interactive Accordion Stack */}
                        <div className="divide-y divide-slate-100 border-b border-slate-100">
                            {focusOptions.map((option, index) => {
                                const isSelected = selectedFocus === index;
                                return (
                                    <div
                                        key={index}
                                        onClick={() => setSelectedFocus(index)}
                                        className={`group relative py-6 transition-all duration-300 cursor-pointer text-left ${isSelected ? "ps-4" : "hover:ps-2"
                                            }`}
                                    >
                                        {/* Subtle Left Dynamic Indicator Line */}
                                        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-[#123A9E] transition-transform duration-300 origin-bottom ${isSelected ? "scale-y-100" : "scale-y-0"
                                            }`} />

                                        <div className="flex items-start justify-between gap-6">
                                            <div className="space-y-2 min-w-0">
                                                <div className="flex items-center gap-3">
                                                    <span className={`text-[10px] font-bold ${isSelected ? "text-[#123A9E]" : "text-slate-300 group-hover:text-slate-400"}`}>
                                                        {option.id}
                                                    </span>
                                                    <h4 className={`text-base font-bold tracking-tight transition-colors duration-200 ${isSelected ? "text-[#123A9E]" : "text-slate-800 group-hover:text-slate-900"
                                                        }`}>
                                                        {option.title}
                                                    </h4>
                                                </div>

                                                {/* Smooth Heights for Description Expansion */}
                                                <div className={`grid transition-all duration-300 ease-in-out ${isSelected ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                                                    }`}>
                                                    <div className="overflow-hidden">
                                                        <p className="text-xs text-slate-500 leading-relaxed font-normal max-w-xl pt-1">
                                                            {option.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Floating Badge Meta */}
                                            <div className="flex items-center gap-3 shrink-0">
                                                <span className={`hidden sm:inline-block text-[9px] uppercase tracking-wider px-2.5 py-1 font-bold border transition-colors ${isSelected
                                                        ? "bg-[#071B52] border-[#071B52] text-white"
                                                        : "bg-slate-50 border-slate-200 text-slate-400 group-hover:text-slate-600 group-hover:border-slate-300"
                                                    }`}>
                                                    {option.metric}
                                                </span>
                                                <div className={`w-5 h-5 border flex items-center justify-center transition-all ${isSelected ? "border-[#123A9E] bg-[#123A9E] text-white" : "border-slate-200 text-transparent"
                                                    }`}>
                                                    <Check size={10} strokeWidth={3} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Interactive Context Meta Footer */}
                        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-5 bg-slate-50/60 border border-slate-100">
                            <div className="flex items-center gap-2.5 text-slate-500">
                                <ShieldAlert size={14} className="text-[#123A9E] shrink-0" />
                                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600">
                                    Zero-Obligation Framework // NDA Standard Guard
                                </span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium sm:text-right">
                                Encrypted Secure Node Pipeline
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;