import { Check, EllipsisVertical, SquareX } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  deleteActivity,
  markActivityAsRead,
} from "@/features/main/api/updateActivities";
import { useActivityMutation } from "@/features/main/hooks/useActivityMutation";

export const ActivityItemAction = ({
  className,
  activityId,
  isRead,
}: {
  className?: string;
  activityId: string;
  isRead: boolean;
}) => {
  const { t } = useTranslation();
  const markAsRead = useActivityMutation(markActivityAsRead);
  const remove = useActivityMutation(deleteActivity);
  const isPending = markAsRead.isPending || remove.isPending;
  const [open, setOpen] = useState(false);
  const onOpenChange = (open: boolean) => {
    setOpen(open);
  };
  return (
    <DropdownMenu open={open} onOpenChange={onOpenChange} modal={false}>
      <DropdownMenuTrigger asChild>
        <button type="button" className={className}>
          <EllipsisVertical className="size-4" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-fit" align="end">
        <DropdownMenuItem
          disabled={isRead || isPending}
          onSelect={() => markAsRead.mutate(activityId)}
        >
          <Check />
          <span>{t("activity.markAsRead")}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          disabled={isPending}
          onSelect={() => remove.mutate(activityId)}
          className="text-button-destructive"
        >
          <SquareX />
          <span>{t("activity.remove")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
