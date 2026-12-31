import type { FriendshipStatus } from "@/features/friends/types/user";
import { cn } from "@/lib/utils";
import { statusClasses } from "@/utils/constant";
import { useTranslation } from "react-i18next";

export const Badge = ({ status }: { status: FriendshipStatus }) => {
  const { t } = useTranslation();

  return (
    <span
      className={cn(
        "flex items-center rounded-full px-2 py-1 text-xs text-white",
        statusClasses[status],
      )}
    >
      {t(`friends.status.${status}`)}
    </span>
  );
};
