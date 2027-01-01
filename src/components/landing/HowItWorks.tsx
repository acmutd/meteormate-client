"use client";
import { useRef } from "react";
import Image from "next/image";
import LandingSection from "./LandingSection";
import { useCursorProximityGlow } from "@/hooks/useCursorProximityGlow";

interface FeatureCardProps {
    number: number;
    icon: "profile" | "match" | "chat";
    title: string;
    description: string;
    connectNext?: boolean;
}

function FeatureIcon({ icon }: { icon: FeatureCardProps["icon"] }) {
    const iconSrc = {
        profile: "/profile.svg",
        match: "/meteor.svg",
        chat: "/chat.svg",
    }[icon];

    return (
        <Image
            src={iconSrc}
            alt=""
            aria-hidden="true"
            width={90}
            height={90}
            className="h-[90px] w-[90px] object-contain"
        />
    );
}

function FeatureCard({
    number,
    icon,
    title,
    description,
    connectNext = false,
}: FeatureCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const connectorRef = useRef<HTMLDivElement>(null);
    useCursorProximityGlow(cardRef, { radius: 220 });
    useCursorProximityGlow(connectorRef, { radius: 200 });

    return (
        <div className="relative z-10">
            <div
                ref={cardRef}
                className="group relative h-[323px] w-[250px] rounded-[10px] p-[1px] font-[family-name:var(--font-outfit)]"
                style={{
                    background:
                        "radial-gradient(46.34% 46.47% at 49.53% 53.53%, rgba(248, 225, 203, 0.4) 0%, rgba(252, 213, 159, 0.4) 100%)",
                }}
            >
                {/* Cursor-tracking glowing border layer (matches hero match cards & constellation) */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[10px]"
                    style={{
                        background:
                            "radial-gradient(circle 220px at var(--glow-x, -999px) var(--glow-y, -999px), #FFE0A3 0%, #FFAB24 30%, #E87C00 58%, transparent 78%)",
                        opacity: "var(--glow-opacity, 0)",
                    }}
                />

                {/* Card surface */}
                <div className="relative z-10 flex h-full w-full flex-col items-center overflow-hidden rounded-[9px] bg-[#1A1919] px-5 pt-[14px] text-center transition-colors duration-300 group-hover:bg-[#211F1C]">
                    {/* Subtle cursor-tracking inner illumination */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[9px]"
                        style={{
                            background:
                                "radial-gradient(circle 220px at var(--glow-x, -999px) var(--glow-y, -999px), rgba(255, 160, 36, 0.14) 0%, transparent 70%)",
                            opacity: "var(--glow-opacity, 0)",
                        }}
                    />

                    <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#FF9100_57.21%,#FFC94C_100%)] font-[family-name:var(--font-orelega-one)] text-base font-bold leading-none text-white">
                        {number}
                    </div>
                    <div className="relative z-10 mt-4 flex h-[130px] w-[130px] shrink-0 items-center justify-center rounded-full border border-[#29251F] bg-[#201E1A] transition-transform duration-300 group-hover:scale-105">
                        <FeatureIcon icon={icon} />
                    </div>
                    <div className="relative z-10 mt-4 space-y-2">
                        <h3 className="text-center text-2xl font-medium text-white transition-colors group-hover:text-primary">
                            {title}
                        </h3>
                        <p className="text-center text-sm font-light leading-[19px] text-[#EEEEEE]">
                            {description}
                        </p>
                    </div>
                </div>
            </div>

            {connectNext && (
                <div
                    ref={connectorRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-full top-1/2 hidden h-[3px] w-[76px] -translate-y-1/2 bg-gradient-to-r from-[#FF9100]/30 to-[#FFC94C]/30 lg:block"
                >
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "radial-gradient(circle 200px at var(--glow-x, -999px) var(--glow-y, -999px), #FFE0A3 0%, #FFAB24 35%, rgba(255, 145, 0, 0.4) 75%, transparent 100%)",
                            opacity: "var(--glow-opacity, 0)",
                            filter: "drop-shadow(0 0 4px rgb(255 145 0 / 75%))",
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default function HowItWorks() {
    const features: FeatureCardProps[] = [
        {
            number: 1,
            icon: "profile",
            title: "Create Your Profile",
            description:
                "Tell us about your lifestyle, preferences, and what you’re looking for.",
        },
        {
            number: 2,
            icon: "match",
            title: "We Matchmake",
            description:
                "Our algorithm analyzes compatibility and finds your best match.",
        },
        {
            number: 3,
            icon: "chat",
            title: "You Chat",
            description:
                "Reach out via email, get to know each other, and find your perfect roommate!",
        },
    ];

    return (
        <LandingSection
            id="howItWorks"
            className="w-full py-24 md:py-32"
        >
            <div className="mb-12 text-center text-white">
                <h2 className="outfit-bold mb-4 text-4xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold">How MeteorMate Works</h2>
                <p className="outfit font-light text-lg sm:text-xs md:text-sm lg:text-lg xl:text-xl 2xl:text-2xl">
                    You&apos;re just a few steps away from finding your perfect match
                </p>
            </div>
            <div className="mx-auto grid max-w-[900px] grid-cols-1 justify-items-center gap-8 md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-[72px]">
                {features.map((feature, index) => (
                    <FeatureCard
                        key={feature.title}
                        {...feature}
                        connectNext={index < features.length - 1}
                    />
                ))}
            </div>
        </LandingSection>
    );
}
