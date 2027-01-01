"use client";
import React from "react";
import Image from "next/image";

interface MeteorCardProps {
    children: React.ReactNode;
    logoSrc?: string;
    logoAlt?: string;
    className?: string;
    compact?: boolean;
}

const MeteorCard: React.FC<MeteorCardProps> = ({
    children,
    logoSrc,
    logoAlt = "MeteorMate Logo",
    className = "",
    compact = false,
}) => {
    if (!logoSrc) return null;
    const cardPadding = compact ? "px-6 pt-10 pb-6" : "px-8 md:px-12 pt-[clamp(2rem,8vh,4rem)] pb-10";
    return (
        <div className={`relative w-full mx-auto ${compact ? "max-w-lg my-12" : "max-w-xl"} ${className}`}>
            {/* Logo peeking out the top */}
            <div className="absolute [top:clamp(-2.5rem,-5vh,-3.5rem)] left-1/2 transform -translate-x-1/2 z-10">
                <Image
                    src={logoSrc}
                    alt={logoAlt}
                    width={1000}
                    height={1000}
                    className="size-[clamp(4rem,15vh,6rem)]"
                    style={{
                        filter: `
              drop-shadow(1px 1px 0 white) 
              drop-shadow(-1px 1px 0 white)
              drop-shadow(1px -1px 0 white)
            `,
                    }}
                />
            </div>
            <div className={`bg-white rounded-2xl shadow-xl w-full ${cardPadding}`}>
                {children}
            </div>
        </div>
    );
};

export default MeteorCard;
