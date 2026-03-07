'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AppDemo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Tightened Opacity mapping for Left Column Text Blocks to fully remove overlap
    // Phase 1 active 0 to 0.3
    const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.35, 0.4], [1, 1, 0, 0]);
    // Phase 2 active 0.35 to 0.65
    const opacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    // Phase 3 active 0.65 to 1.0
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 1, 1], [0, 1, 1, 1]);

    // Opacity mapping for Right Column Visuals matching the text phases exactly
    const visualOpacity1 = useTransform(scrollYProgress, [0, 0.25, 0.35, 0.4], [1, 1, 0, 0]);
    const visualOpacity2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const visualOpacity3 = useTransform(scrollYProgress, [0.6, 0.7, 1, 1], [0, 1, 1, 1]);

    // 3D Scale mapping for Right Column Visuals
    const scale1 = useTransform(scrollYProgress, [0, 0.25, 0.35, 0.4], [1, 1, 0.8, 0.8]);
    const scale2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0.8, 1, 1, 0.8]);
    const scale3 = useTransform(scrollYProgress, [0.6, 0.7, 1, 1], [0.8, 1, 1, 1]);

    // Y-Translation mapping for Right Column Visuals (tighter distances)
    const visualY1 = useTransform(scrollYProgress, [0, 0.25, 0.35, 0.4], [0, 0, -20, -20]);
    const visualY2 = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [20, 0, 0, -20]);
    const visualY3 = useTransform(scrollYProgress, [0.6, 0.7, 1, 1], [20, 0, 0, 0]);

    return (
        <section ref={containerRef} id="app-demo" className="relative">
            {/* Shared Background aesthetic */}
            {/* Ambient background removed to allow global body color to bleed through */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_50%,rgba(73,92,82,0.15)_0%,rgba(4,5,4,1)_100%)] -z-10" />
            <div className="absolute inset-0 opacity-[0.03] mix-blend-screen bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none -z-10"></div>

            {/* Sticky Screen Fades (Fog) & Header */}
            {/* 
                An absolute wrapper that matches the full 300vh height of the section.
                Inside, we use `sticky` to pin gradient "fog" blocks to the top and bottom of the viewport.
                This physically fades out any text that attempts to scroll off the screen, preventing it from ever being seen behind the transparent navbar.
            */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-30">
                {/* Top Fog - covers navbar area completely and holds the section title */}
                <div
                    className="sticky top-0 w-full flex flex-col justify-end pb-6"
                    style={{
                        height: '180px',
                        background: 'linear-gradient(to bottom, #040504 50%, rgba(4,5,4,0.95) 75%, transparent 100%)'
                    }}
                >
                    <div className="max-w-7xl mx-auto px-6 w-full flex justify-center text-center">
                        <h3 className="text-white text-2xl md:text-3xl font-semibold tracking-tight shadow-black drop-shadow-md">
                            How AutoApplier Works
                        </h3>
                    </div>
                </div>

                {/* Bottom Fog - softens the entrance of scrolling text from the bottom */}
                <div
                    className="sticky top-[calc(100vh-150px)] w-full h-[150px]"
                    style={{
                        background: 'linear-gradient(to top, #040504 20%, rgba(4,5,4,0.8) 60%, transparent 100%)'
                    }}
                />
            </div>

            <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-6 relative z-10 pt-[50px]">

                {/* Left Column: Naturally Scrolling Text */}
                <div className="w-full md:w-1/2 flex flex-col z-10 pb-[20vh] pt-[15vh]">

                    {/* Content Blocks - Centered in their respective viewport spaces */}
                    <div className="min-h-[80vh] flex flex-col justify-center">
                        <motion.div style={{ opacity: opacity1 }} className="space-y-4 pr-0 md:pr-12">
                            <div className="text-white md:text-[#a0cfae] text-sm font-bold tracking-widest uppercase shadow-black drop-shadow-md">AI Resume Generator</div>
                            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight leading-[1.1] shadow-black drop-shadow-md">
                                Transform your experience into an interview-landing resume
                            </h2>
                            <p className="text-neutral-400 text-[16px] md:text-[18px] leading-relaxed font-medium">
                                Transform your experience into an interview-landing resume with our ATS-optimized system that understands what recruiters want. Smart keyword optimization to maximize ATS pass rate and automatic skills matching.
                            </p>
                        </motion.div>
                    </div>

                    <div className="min-h-[80vh] flex flex-col justify-center">
                        <motion.div style={{ opacity: opacity2 }} className="space-y-4 pr-0 md:pr-12">
                            <div className="text-white md:text-[#a0cfae] text-sm font-bold tracking-widest uppercase shadow-black drop-shadow-md">AI Job Agent</div>
                            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight leading-[1.1] shadow-black drop-shadow-md">
                                Let an AI agent take over the exhausting part of job hunting
                            </h2>
                            <p className="text-neutral-400 text-[16px] md:text-[18px] leading-relaxed font-medium">
                                One click, and it applies for you in the background while you focus on your life. Finds the right roles for you automatically. Handles the entire application flow on its own and sends out hundreds of applications in minutes.
                            </p>
                        </motion.div>
                    </div>

                    <div className="min-h-[80vh] flex flex-col justify-center">
                        <motion.div style={{ opacity: opacity3 }} className="space-y-4 pr-0 md:pr-12">
                            <div className="text-white md:text-[#a0cfae] text-sm font-bold tracking-widest uppercase shadow-black drop-shadow-md">Automated Dashboard</div>
                            <h2 className="text-4xl md:text-5xl font-serif text-white tracking-tight leading-[1.1] shadow-black drop-shadow-md">
                                A tracker where applications don&apos;t get lost
                            </h2>
                            <p className="text-neutral-400 text-[16px] md:text-[18px] leading-relaxed font-medium">
                                See exactly where we applied, when, and what the response was. Switch between Approve First or Fully Auto anytime. Blacklist your current employer and unwanted companies to ensure discrete job hunting.
                            </p>
                        </motion.div>
                    </div>

                </div>

                {/* Right Column: Sticky Visuals */}
                <div className="hidden md:flex w-1/2 h-screen sticky top-0 items-center justify-center pt-[150px]">

                    {/* Visual 1: Skeleton Document */}
                    {/* Added style={{ scale: scaleX }} to all motion divs for 3D layering approach */}
                    <motion.div
                        style={{ opacity: visualOpacity1, y: visualY1, scale: scale1 }}
                        className="absolute w-[80%] aspect-square bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 flex flex-col gap-4 shadow-2xl"
                    >
                        <div className="w-1/3 h-6 bg-white/10 rounded-md animate-pulse" />
                        <div className="w-full h-4 bg-white/5 rounded-md mt-4" />
                        <div className="w-[90%] h-4 bg-white/5 rounded-md" />
                        <div className="w-[95%] h-4 bg-white/5 rounded-md" />
                        <div className="w-1/2 h-4 bg-white/20 rounded-md mt-4 animate-pulse" />
                        <div className="w-[85%] h-4 bg-white/5 rounded-md" />
                    </motion.div>

                    {/* Visual 2: Processing Terminal */}
                    <motion.div
                        style={{ opacity: visualOpacity2, y: visualY2, scale: scale2 }}
                        className="absolute w-[80%] aspect-square bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 shadow-2xl font-mono text-sm"
                    >
                        <div className="flex gap-2 mb-6">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                        </div>
                        <div className="space-y-3 text-neutral-400">
                            <p className="text-white/70">{'>'} Initializing job search protocol...</p>
                            <p>{'>'} Scanning LinkedIn for matching roles...</p>
                            <p>{'>'} Found 142 matches for &quot;Frontend Engineer&quot;.</p>
                            <p>{'>'} Generating curated cover letters...</p>
                            <p className="animate-pulse">{'>'} Submitting applications [12/142]...</p>
                        </div>
                    </motion.div>

                    {/* Visual 3: Tracking Table */}
                    <motion.div
                        style={{ opacity: visualOpacity3, y: visualY3, scale: scale3 }}
                        className="absolute w-[80%] aspect-square bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-4"
                    >
                        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
                            <div className="font-semibold text-white">Recent Activity</div>
                            <div className="text-xs bg-white/10 px-3 py-1 rounded-full text-white/70">Last 24h</div>
                        </div>
                        {[
                            { company: "Vercel", role: "Frontend Dev", status: "Applied", color: "text-blue-400" },
                            { company: "Stripe", role: "Software Engineer", status: "Interview", color: "text-green-400" },
                            { company: "Supabase", role: "React Engineer", status: "Applied", color: "text-blue-400" },
                            { company: "Linear", role: "Product Engineer", status: "Applying...", color: "text-white/70 animate-pulse" },
                        ].map((row, i) => (
                            <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                                <div>
                                    <div className="text-sm text-white font-medium">{row.company}</div>
                                    <div className="text-xs text-neutral-500">{row.role}</div>
                                </div>
                                <div className={`text-xs font-semibold ${row.color}`}>{row.status}</div>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
