"use client";

import LandingPageMatchCard, { type LandingPageMatchCardProps } from "@/components/cardComponent/LandingPageMatchCard";
import MatchConstellation from "@/components/landing/MatchConstellation";
import StarsBackground from "@/components/landing/StarsBackground";
import { useRef } from "react";

// Responsive positions relative to the hero constellation canvas (keeps the
// 2xl desktop composition intact while scaling cleanly down to smaller screens).
export const LANDING_MATCHES: {
    positionClassName: string;
    card: LandingPageMatchCardProps;
}[] = [
    {
        positionClassName:
            "right-0 top-[37%] w-[224px] md:w-[244px] lg:right-0 lg:top-[32%] lg:w-[270px] xl:right-[2%] xl:top-[26%] xl:w-[332px] 2xl:right-[4%] 2xl:top-[25%] 2xl:w-[384px]",
        card: {
            name: "Amelia B.",
            initials: "AB",
            major: "Computer Science",
            onCampus: true,
            sleepSchedule: "earlybird",
            budgetMin: 1200,
            budgetMax: 1800,
            matchPercent: 74,
        },
    },
    {
        positionClassName:
            "left-[8%] top-[69%] w-[224px] md:left-[10%] md:top-[67%] md:w-[244px] lg:left-[14%] lg:top-[64%] lg:w-[270px] xl:left-[18%] xl:top-[62%] xl:w-[332px] 2xl:left-[20%] 2xl:top-[60%] 2xl:w-[384px]",
        card: {
            name: "Noah R.",
            initials: "NR",
            major: "Mechanical Engineering",
            onCampus: false,
            sleepSchedule: "nightowl",
            budgetMin: 800,
            budgetMax: 1100,
            matchPercent: 92,
        },
    },
    {
        positionClassName:
            "left-0 top-[8%] w-[224px] md:top-[12%] md:w-[244px] lg:left-0 lg:top-[14%] lg:w-[270px] xl:left-[1%] xl:top-[20%] xl:w-[332px] 2xl:left-[5%] 2xl:top-[21%] 2xl:w-[384px]",
        card: {
            name: "Sofia K.",
            initials: "SK",
            major: "Business Administration",
            onCampus: true,
            sleepSchedule: "flexible",
            budgetMin: 950,
            budgetMax: 1400,
            matchPercent: 86,
        },
    },
];

export default function LandingMatchCards({ layout = "stacked" }: { layout?: "desktop" | "stacked" }) {
    const cardsRef = useRef<HTMLUListElement>(null);

    if (layout === "desktop") {
        return (
            <div className="relative w-full aspect-[0.92/1] md:aspect-[1.05/1] lg:aspect-[1.3/1] xl:aspect-[1.52/1] 2xl:aspect-[1.55/1]">
                <div className="pointer-events-none absolute -inset-x-4 -inset-y-6" aria-hidden="true">
                    <StarsBackground count={64} opacity={0.45} fixed={false} background={false} />
                </div>
                <MatchConstellation cardsRef={cardsRef} layout={layout} />
                <ul ref={cardsRef} className="absolute inset-0" aria-label="Example roommate matches">
                    {LANDING_MATCHES.map(({ positionClassName, card }) => (
                        <li
                            key={card.initials}
                            className={`absolute [&>div]:max-w-none ${positionClassName}`}
                        >
                            <LandingPageMatchCard {...card} />
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    // Stack below the hero only on narrow mobile screens where side-by-side cannot fit.
    return (
        <div className="relative mx-auto mb-24 w-full max-w-sm px-6 sm:hidden" aria-label="Example roommate matches">
            <div className="pointer-events-none absolute -inset-x-20 -inset-y-6" aria-hidden="true">
                <StarsBackground count={36} opacity={0.45} fixed={false} background={false} />
            </div>
            <MatchConstellation cardsRef={cardsRef} layout={layout} />
            <ul ref={cardsRef} className="relative grid gap-16 py-8">
                {LANDING_MATCHES.map(({ card }) => (
                    <li key={card.initials}>
                        <LandingPageMatchCard {...card} />
                    </li>
                ))}
            </ul>
        </div>
    );
}
