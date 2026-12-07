"use client";

import Filters from "./Filters";
import RecentActivity from "./RecentActivity";
import { LikeNotification } from "@/lib/notifications";

type FilterSideBarProps = {
  loadingNotifications?: boolean;
  top3?: LikeNotification[];
};

export default function FilterSideBar({
    loadingNotifications = false,
    top3 = [],
}: FilterSideBarProps) {
    return (
        <aside className="mx-auto flex w-full max-w-md flex-col gap-6 sm:max-w-xl lg:max-w-195">
            <Filters />

            <RecentActivity
                loadingNotifications={loadingNotifications}
                top3={top3}
            />
        </aside>
    );
}
