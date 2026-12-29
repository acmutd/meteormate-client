"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import NotificationBell from "@/components/navigation/notificationBell";
import ProfileAvatar from "@/components/navigation/ProfileAvatar";

export default function Navbar() {
    const router = useRouter();

    return (
        <header className="relative z-50 shadow-lg shadow-gray-100">
            <div className="flex h-14 w-full items-center justify-between px-3 py-10 sm:px-6 md:px-10">
                
                <button
                    className="group relative flex cursor-pointer items-center gap-2 sm:gap-4"
                    onClick={() => router.push("/dashboard")}
                >
                    <div className="relative">
                        <Image
                            src="/MM_logo_V2.svg"
                            alt="MeteorMate Logo"
                            width={56}
                            height={56}
                            className="transition-transform duration-300 group-hover:scale-110"
                            priority
                        />

                        <div className="absolute inset-0 bg-white/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </div>
                    
                    <div className="flex flex-col leading-tight items-start">
                        <h1 className="font-pavanam font-bold md:text-2xl text-lg tracking-tight bg-gradient-to-r from-primary via-secondary to-primary-hover bg-clip-text text-transparent">
                            MeteorMate
                        </h1>

                        <span className="text-[10px] md:text-xs font-pavanam font-medium text-black/70 uppercase tracking-widest">
                            Powered by ACM Dev
                        </span>
                    </div>
                </button>

                <div className="flex gap-3 sm:gap-6">
                    <NotificationBell />
                    <ProfileAvatar />
                </div>
            </div>
        </header>
    );
}
