"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { doSignOut } from "@/firebase/auth";

import {
    DiscoverIcon,
    MatchesIcon,
    GroupsIcon,
    MessagesIcon,
    SettingsIcon,
    ProfileIcon,
} from "@/components/icons/sidebar-icons";

export default function Sidebar() {
    const router = useRouter();
    const pathname = usePathname();

    const items = [
        { label: "Discover", href: "/dashboard", icon: DiscoverIcon },
        { label: "Matches", href: "/dashboard/matches", icon: MatchesIcon },
        { label: "Roommate Groups", href: "/dashboard/groups", icon: GroupsIcon },
        { label: "Notification", href: "/dashboard/notify", icon: MessagesIcon },
        { label: "Profile", href: "/dashboard/profile", icon: ProfileIcon },
    ];

    const isSettingsActive = pathname === "/dashboard/settings";

    const handleSignOut = async () => {
        await doSignOut();
        router.replace("/authentication");
    };

    const navItemClass = (active: boolean) =>
        `flex w-full cursor-pointer items-center justify-center gap-3 rounded-md py-2 transition md:justify-start md:px-4 ${
            active
                ? "bg-gradient-to-r from-primary to-secondary text-white shadow-md"
                : "text-gray-700 hover:bg-gray-50"
        }`;

    const iconClass = (active: boolean) =>
        `w-6 h-6 transition ${active ? "text-white" : "text-gray-800"}`;


    return (
        <aside className="mx-1 my-3 flex w-16 shrink-0 flex-col overflow-y-auto border-r border-[#F1EADA] px-2 py-5 md:w-70 md:px-5">
            <nav className="space-y-2 flex-1">
                {items.map((item) => {
                    const isActive = item.href === "/dashboard/profile" 
                        ? pathname.startsWith(item.href)
                        : pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center justify-center gap-3 rounded-md py-2 transition md:justify-start md:px-5 ${
                                isActive
                                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-md"
                                    : "text-gray-700 hover:bg-gray-50"
                            }`}
                        >
                            <Icon
                                className={`w-6 h-6 transition ${
                                    isActive ? "text-white" : "text-gray-800"
                                }`}
                            />

                            <span className="max-md:sr-only">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-4 border-t border-[#F1EADA] mb-2">

                <div className="mb-4 hidden flex-col items-center justify-center rounded-md bg-[#FFE5C2] px-10 py-2 md:flex">
                    <p className="text-[75%] text-center mb-1 text-gray-600"> Want to learn more about the other ACM products?</p>
                    {/* todo - make this button relatively positioned instead of absolute */}
                    <a href="https://acmutd.co/development"><button className="bg-linear-to-r from-primary to-secondary text-white px-12 py-1 rounded-md text-[65%] cursor-pointer items-center justify-center"> Learn More </button></a>
                </div>

                <button
                    onClick={() => router.push("/dashboard/settings")}
                    className={navItemClass(isSettingsActive)}
                >
                    <SettingsIcon className={iconClass(isSettingsActive)} />
                    <span className="max-md:sr-only">Settings</span>
                </button>

                <button
                    onClick={() => {
                        // todo: still need to make the logout thing working - aastha notes
                        void handleSignOut();
                    }}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md py-2 text-black transition hover:bg-gray-50 md:justify-start md:px-4"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
                    </svg>
                    <span className="max-md:sr-only">Logout</span>
                </button>
            </div>
        </aside>
    );
}
