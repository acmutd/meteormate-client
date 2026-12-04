"use client";
import { Link } from "react-scroll";
import { ArrowRight } from "lucide-react";
import LandingMatchCards from "./LandingMatchCards";

export default function HeroSection() {
    return (
        <section
            className="relative min-h-[100vh] w-full flex items-center justify-center overflow-hidden pt-24 pb-12 sm:pt-24 sm:pb-12 md:pt-28 md:pb-16 lg:pt-32 lg:pb-20 2xl:pt-28 2xl:pb-16">

            <div className="w-full max-w-[1536px] mx-auto px-5 sm:px-6 lg:px-8 2xl:px-6 z-10 relative">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 sm:gap-3 md:gap-4 lg:gap-6">
                    <div className="flex flex-col items-start text-left shrink-0 sm:w-[250px] md:w-[300px] lg:w-[360px] xl:w-[440px] 2xl:w-auto 2xl:max-w-xl">

                        {/* Badge */}
                        <div
                            className="inline-flex items-center gap-2 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-[11px] lg:text-xs font-semibold text-primary mb-5 md:mb-6 lg:mb-7 2xl:mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inset-0 rounded-full bg-primary opacity-75"/>
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"/>
                            </span>
                            Powered by ACM Development
                        </div>

                        <h1 className="text-4xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black tracking-[-0.03em] mb-4 md:mb-5 2xl:mb-6 leading-[1.1]">
                            <span className="bg-gradient-to-r from-white via-white/95 to-zinc-200 bg-clip-text text-transparent">Find your</span>
                            <br/>
                            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">perfect roommate</span>
                            <br/>
                            <span className="bg-gradient-to-r from-white via-white/95 to-zinc-200 bg-clip-text text-transparent">here at UT Dallas</span>
                        </h1>

                        <p className="text-lg sm:text-xs md:text-sm lg:text-lg xl:text-xl 2xl:text-2xl text-zinc-300 mb-6 sm:mb-5 md:mb-6 lg:mb-8 2xl:mb-10 leading-relaxed max-w-md sm:max-w-[235px] md:max-w-[280px] lg:max-w-sm 2xl:max-w-md">
                            Our smart matcher helps you find compatible roommates based on lifestyle, habits, and what matters most to you.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
                            <Link
                                to="getStarted"
                                smooth={true}
                                duration={800}
                                offset={-100}
                                className="group bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-black font-semibold px-6 py-3.5 sm:px-3 sm:py-2 md:px-4 md:py-2.5 lg:px-5 lg:py-3 xl:px-7 xl:py-3.5 2xl:px-8 2xl:py-4 rounded-xl lg:rounded-2xl text-base sm:text-xs md:text-sm lg:text-base 2xl:text-lg shadow-lg hover:shadow-orange-500/30 hover:scale-[1.02] transition-all duration-300 cursor-pointer whitespace-nowrap"
                            >
                                <span className="flex items-center gap-1.5 lg:gap-2">
                                    Start Your Search!
                                    <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5 lg:w-5 lg:h-5 group-hover:translate-x-1 transition-transform"/>
                                </span>
                            </Link>

                            <Link
                                to="howItWorks"
                                smooth={true}
                                duration={800}
                                offset={-100}
                                className="flex items-center justify-center gap-3 px-6 py-3.5 sm:px-3 sm:py-2 md:px-4 md:py-2.5 lg:px-5 lg:py-3 xl:px-7 xl:py-3.5 2xl:px-8 2xl:py-4 rounded-xl lg:rounded-2xl border-2 border-orange-500 bg-black text-white font-semibold text-base sm:text-xs md:text-sm lg:text-base 2xl:text-lg hover:bg-orange-500/10 transition-all duration-300 cursor-pointer whitespace-nowrap"
                            >
                                Learn More
                            </Link>
                        </div>
                    </div>

                    <div className="hidden sm:block relative flex-1 min-w-0">
                        <LandingMatchCards layout="desktop" />
                    </div>
                </div>
            </div>
        </section>
    );
}
