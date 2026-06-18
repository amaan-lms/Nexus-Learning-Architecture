"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [visible, setVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Solutions", href: "#solutions" },
        { name: "Why Nexus", href: "#why-nexus" },
        { name: "Contact", href: "#contact" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Subtle state shift when page content starts passing beneath the nav bar
            if (currentScrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }

            // Smart Scroll: Executive auto-hide system to maximize layout workspace
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setVisible(false);
                setOpen(false);
            } else {
                setVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-[0.16,1,0.3,1] ${visible ? "translate-y-0" : "-translate-y-full"
                }`}
        >
            {/* Structural Content Wrap */}
            <div
                className={`w-full transition-all duration-300 border-b ${scrolled
                        ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200/80"
                        : "bg-white border-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 sm:px-8">
                    {/* Balanced Corporate Grid Architecture */}
                    <div className="h-20 lg:h-24 flex items-center justify-between">

                        {/* Logo Block: Matches the asymmetrical split boundary spacing */}
                        <a href="/" className="flex items-center gap-3.5 group shrink-0">
                            <div className="w-9 h-9 bg-[#071B52] flex items-center justify-center relative overflow-hidden transition-transform duration-300">
                                <div className="w-3.5 h-3.5 border border-teal-400 rotate-45" />
                            </div>

                            <div className="flex flex-col">
                                <span className="text-base font-black text-[#071B52] uppercase tracking-wider leading-none">
                                    Nexus
                                </span>
                                <span className="text-[9px] uppercase tracking-[0.2em] text-slate-400 mt-1 font-bold">
                                    Learning Architecture
                                </span>
                            </div>
                        </a>

                        {/* Desktop Navigation Link Cluster */}
                        {/* Implements the structured, single-line horizontal array found in Screenshot 2026-06-18 115522.jpg */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="px-5 py-2.5 text-xs uppercase tracking-widest font-bold text-slate-500 hover:text-[#071B52] transition-colors relative"
                                >
                                    {link.name}
                                    {/* Minimalist lower indicator rule */}
                                    <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-[#123A9E] opacity-0 hover:opacity-100 transition-opacity" />
                                </a>
                            ))}
                        </nav>

                        {/* Desktop Call to Action Block */}
                        <div className="hidden md:flex items-center">
                            <a
                                href="#contact"
                                className="flex items-center gap-2 bg-[#071B52] hover:bg-[#123A9E] text-white px-6 py-3 text-xs uppercase tracking-wider font-semibold transition-all group"
                            >
                                Start Conversation
                                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                            </a>
                        </div>

                        {/* Mobile Infrastructure Trigger Toggle */}
                        <button
                            onClick={() => setOpen(!open)}
                            className="md:hidden p-2 text-[#071B52] hover:bg-slate-50 transition-colors focus:outline-none"
                            aria-label="Toggle Navigation Interface"
                        >
                            {open ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Architecture Menu */}
            <div
                className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-xl transition-all duration-400 ease-[0.16,1,0.3,1] ${open
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-4 pointer-events-none"
                    }`}
            >
                <div className="px-6 py-8 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="text-slate-600 font-bold text-xs uppercase tracking-widest py-2 border-b border-slate-50 hover:text-[#071B52] transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                    <a
                        href="#contact"
                        onClick={() => setOpen(false)}
                        className="flex justify-center items-center gap-2 bg-[#071B52] active:bg-[#123A9E] text-white py-3.5 text-xs uppercase tracking-wider font-semibold transition-colors mt-4"
                    >
                        Start Conversation
                        <ArrowRight size={14} />
                    </a>
                </div>
            </div>
        </header>
    );
};

export default Navbar;