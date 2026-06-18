import {
    UsersRound,
    Layers3,
    Building2,
    ArrowRight
} from "lucide-react";

const WhyNexus = () => {
    const reasons = [
        {
            icon: UsersRound,
            title: "A Complete Team, Not a Lone Designer",
            text: "Single hires resolve single assets. Nexus provides a fully integrated squad of system architects, knowledge curators, and learning technology specialists working in tandem.",
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80"
        },
        {
            icon: Layers3,
            title: "Architecture Over Isolated Content",
            text: "We measure success by structural health, not course counts. We align your onboarding tracks, centralize messy SOP structures, and secure clear operational performance loops.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
        },
        {
            icon: Building2,
            title: "Built Around Your Active Reality",
            text: "No generic templates or forced software migrations. We design custom architectures directly over your current technology stacks, legacy data, and target metrics.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
        }
    ];

    return (
        <section id="why-nexus" className="relative py-24 md:py-24 bg-slate-50 font-sans text-slate-900 overflow-hidden">
            {/* Structural Background Pattern */}
            <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(7,27,82,1)_1px,transparent_1px),linear-gradient(90deg,rgba(7,27,82,1)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
            <div className="absolute right-0 top-1/4 w-96 h-96 bg-teal-500/[0.03] rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">

                {/* Section Header */}
                <div className="max-w-3xl mb-16 md:mb-20">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <span className="w-6 h-px bg-teal-600" />
                        <span className="text-xs font-bold uppercase tracking-widest text-teal-600">Why Nexus</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-light tracking-tight text-[#071B52] leading-tight">
                        More than training. We build <br />
                        <span className="font-black text-[#123A9E]">Connected Performance Systems.</span>
                    </h2>
                </div>

                {/* Streamlined Bento Feature Grid */}
                <div className="grid md:grid-cols-3 gap-8 items-stretch">
                    {reasons.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="flex flex-col justify-between bg-white border border-slate-200/80  overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group"
                            >
                                {/* Content Block */}
                                <div className="p-6 sm:p-8 space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div className="p-3 bg-blue-50 text-[#123A9E] rounded-xl group-hover:bg-[#071B52] group-hover:text-teal-400 transition-colors duration-300">
                                            <Icon size={20} className="stroke-[1.5]" />
                                        </div>
                                        {/* <span className="text-[10px] font-mono font-bold text-slate-300">
                                            // 0{index + 1}
                                        </span> */}
                                    </div>

                                    <div className="space-y-2">
                                        <h3 className="text-lg font-bold text-[#071B52] tracking-tight transition-colors group-hover:text-[#123A9E]">
                                            {item.title}
                                        </h3>
                                        <p className="text-sm text-slate-600 leading-relaxed font-light">
                                            {item.text}
                                        </p>
                                    </div>
                                </div>

                                {/* Dynamic Image Frame */}
                                <div className="h-44 overflow-hidden relative mt-auto border-t border-slate-100">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B52]/10 to-transparent pointer-events-none" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Call-To-Action Board */}
                <div className="mt-12 p-8 sm:p-10 bg-[#071B52] text-white  relative overflow-hidden shadow-xl">
                    <div className="absolute top-0 right-1/4 w-px h-full bg-white/[0.02] pointer-events-none" />

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                        <div className="max-w-2xl space-y-2">
                            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                                See how a unified team engineers long-term stability.
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                                We integrate experience architecture, cross-functional knowledge layers, and diagnostic performance metrics to seal functional infrastructure gaps permanently.
                            </p>
                        </div>

                        <button className="inline-flex items-center gap-2.5 bg-teal-400 hover:bg-teal-300 text-[#071B52] px-6 py-3.5  font-bold text-xs uppercase tracking-widest transition-all shadow-md shrink-0 group/btn">
                            Start The Conversation
                            <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-0.5" />
                        </button>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default WhyNexus;